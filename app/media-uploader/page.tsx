'use client';

import React, { useState, useCallback, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CloudUpload, FileCheck, Loader2, Copy, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

interface UploadResponse {
  status: number | string;
  message: string;
  data: string | null;
  time: string;
}

export default function MediaUploaderPage() {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  
  // Create a ref to store the dropzone input
  const dropzoneInputRef = useRef<HTMLInputElement | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const selectedFile = acceptedFiles[0];

        // Client-side validation before upload
        if (selectedFile.size > 250 * 1024 * 1024) {
          toast({
            variant: 'destructive',
            title: 'File Terlalu Besar',
            description: 'Ukuran maksimal file adalah 250MB',
          });
          return;
        }

        // Validate file type
        const allowedTypes = [
          'image/jpeg', 'image/png', 'image/gif', 'image/webp', 
          'video/mp4', 'video/mpeg', 'video/quicktime', 
          'video/x-msvideo', 'video/x-flv', 'video/webm'
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
          toast({
            variant: 'destructive',
            title: 'Tipe File Tidak Didukung',
            description: 'Hanya gambar dan video yang diizinkan',
          });
          return;
        }

        setFile(selectedFile);
      }
    },
    [toast],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.avi', '.mov'],
    },
    maxFiles: 1,
    // Prevent automatic opening of file dialog
    noClick: true,
    noKeyboard: true,
  });

  const handleUpload = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'Tidak Ada File',
        description: 'Pilih file terlebih dahulu',
      });
      return;
    }

    setIsUploading(true);
    setUploadResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('https://api.side.my.id/v1/media/upload', {
        method: 'POST',
        body: formData,
      });

      const result: UploadResponse = await response.json();

      if (result.status === 200) {
        toast({
          title: 'Upload Berhasil',
          description: result.message,
        });
        setUploadResult(result);
        // Clear the file after successful upload
        setFile(null);
      } else {
        // Handle error responses from backend
        toast({
          variant: 'destructive',
          title: 'Upload Gagal',
          description: result.message || 'Terjadi kesalahan saat upload',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Kesalahan Jaringan',
        description: 'Pastikan koneksi internet anda stabil',
      });
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const openFileDialog = () => {
    if (dropzoneInputRef.current) {
      dropzoneInputRef.current.click();
    }
  };

  const clearFile = () => {
    setFile(null);
    setUploadResult(null);
  };

  const copyUrlToClipboard = () => {
    if (uploadResult?.data) {
      navigator.clipboard.writeText(uploadResult.data);
      toast({
        title: 'URL Disalin',
        description: 'URL media telah disalin ke clipboard',
      });
    }
  };

  return (
    <div className='container mx-auto px-4 py-8'>
      <Link
        href='/'
        className='inline-flex items-center text-primary hover:underline mb-6'
      >
        <ArrowLeft className='mr-2' size={20} />
        Kembali ke Dashboard
      </Link>
      <Card className='max-w-xl mx-auto'>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <CloudUpload className='h-6 w-6 text-purple-500' />
            Media Uploader
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-colors
              ${
                isDragActive
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-300 hover:border-purple-300'
              }
            `}
          >
            <input {...getInputProps()} ref={dropzoneInputRef} />
            {file ? (
              <div className='flex flex-col items-center'>
                <FileCheck className='h-12 w-12 text-green-500 mb-4' />
                <p className='text-lg font-semibold'>{file.name}</p>
                <p className='text-sm text-gray-500'>
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <div className='flex gap-4 mt-4'>
                  <Button variant='outline' onClick={clearFile}>
                    Ganti File
                  </Button>
                  <Button onClick={handleUpload} disabled={isUploading}>
                    {isUploading ? (
                      <>
                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                        Mengunggah...
                      </>
                    ) : (
                      'Upload'
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <CloudUpload className='h-12 w-12 mx-auto text-gray-400 mb-4' />
                <p
                  className='text-gray-600 cursor-pointer'
                  onClick={openFileDialog}
                >
                  Seret dan lepas file di sini, atau klik untuk memilih
                </p>
                <p className='text-sm text-gray-400 mt-2'>
                  Maks. 250MB (Gambar/Video)
                </p>
              </>
            )}
          </div>

          {uploadResult?.data && (
            <div className='mt-6 bg-green-50 border border-green-200 rounded-lg p-4'>
              <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                  <p className='font-semibold text-green-800'>
                    Upload Berhasil
                  </p>
                  <Button
                    variant='outline'
                    size='sm'
                    onClick={copyUrlToClipboard}
                    className='flex items-center gap-2'
                  >
                    <Copy className='h-4 w-4' />
                    Salin URL
                  </Button>
                </div>
                <div className='bg-white border rounded-md p-3'>
                  <p className='text-sm text-gray-600 break-words'>
                    
                    <a
                      href={uploadResult.data}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-600 hover:underline'
                    >
                      {uploadResult.data}
                    </a>
                  </p>
                </div>
                <div className='text-xs text-gray-500'>
                  Waktu Upload: {new Date(uploadResult.time).toLocaleString()}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}