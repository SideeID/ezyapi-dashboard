'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Copy, Download } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Footer from '@/components/dashboard/footer';

const downloadEndpoints = [
  {
    id: 'instagram',
    title: 'Instagram Downloader',
    endpoint: 'api.side.my.id/v1/download/instagram',
    method: 'GET',
    description:
      'Download video dan foto dari Instagram (Post, Reels, Stories)',
    exampleUrl: 'https://www.instagram.com/reel/DFho-pYylIu/',
    active: true,
  },
  {
    id: 'tiktok',
    title: 'TikTok Downloader',
    endpoint: 'api.side.my.id/v1/download/tiktok',
    method: 'GET',
    description: 'Download video dari TikTok tanpa watermark',
    exampleUrl: 'https://www.tiktok.com/@username/video/1234567890',
    active: true,
  },
  {
    id: 'rednote',
    title: 'RedNote Downloader',
    endpoint: 'api.side.my.id/v1/download/rednote',
    method: 'GET',
    description: 'Download konten dari RedNote',
    exampleUrl: 'https://www.xiaohongshu.com/explore',
    active: true,
  },
  {
    id: 'facebook',
    title: 'Facebook Downloader',
    endpoint: 'api.side.my.id/v1/download/facebook',
    method: 'GET',
    description: 'Download video dari Facebook',
    exampleUrl: 'https://www.facebook.com/share/v/1YHiouD8W6/',
    active: true,
  },
  {
    id: 'threads',
    title: 'Threads Downloader',
    endpoint: 'api.side.my.id/v1/download/threads',
    method: 'GET',
    description: 'Download video dari Twitter Threads',
    exampleUrl: 'https://twitter.com/username/status/1234567890',
    active: false,
  }
];

export default function DownloadServicePage() {
  const { toast } = useToast();
  const [inputUrls, setInputUrls] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, string>>({});
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {},
  );

  const handleTest = async (endpointId: string, endpoint: string) => {
    const url = inputUrls[endpointId];
    if (!url) {
      toast({
        title: 'URL Required',
        description: 'Please enter a URL to test the endpoint.',
        variant: 'destructive',
      });
      return;
    }

    setLoadingStates((prev) => ({ ...prev, [endpointId]: true }));
    try {
      const response = await fetch(
        `https://${endpoint}?url=${encodeURIComponent(url)}`,
      );
      const data = await response.json();
      setResults((prev) => ({
        ...prev,
        [endpointId]: JSON.stringify(data, null, 2),
      }));
    } catch (error) {
      console.error('Error:', error);
      setResults((prev) => ({
        ...prev,
        [endpointId]: 'Error occurred while fetching the result.',
      }));
    } finally {
      setLoadingStates((prev) => ({ ...prev, [endpointId]: false }));
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Tersalin ke clipboard',
      description: 'Teksnya udah disalin ke clipboard kamu.',
    });
  };

  return (
    <div className='container mx-auto px-4 py-8'>
      <Link
        href='/'
        className='inline-flex items-center text-primary hover:underline mb-6'
      >
        <ArrowLeft className='mr-2' size={20} />
        Back to Dashboard
      </Link>

      <h1 className='text-3xl font-bold mb-6 flex items-center'>
        <Download className='mr-2' size={32} />
        Download Service Endpoints
      </h1>

      <Accordion type='single' collapsible className='w-full space-y-4'>
        {downloadEndpoints.map((endpoint) => (
          <AccordionItem
            key={endpoint.id}
            value={endpoint.id}
            className='border rounded-lg px-6'
          >
            <AccordionTrigger className='hover:no-underline'>
              <div className='flex flex-col items-start gap-2 text-left'>
                <div className='flex items-center gap-2'>
                  <h2 className='text-xl font-semibold'>{endpoint.title}</h2>
                  <Badge>{endpoint.method}</Badge>
                  <Badge variant={endpoint.active ? 'default' : 'secondary'}>
                    {endpoint.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <p className='text-sm text-muted-foreground'>
                  {endpoint.description}
                </p>
              </div>
            </AccordionTrigger>
            <AccordionContent className='pt-4 space-y-4'>
              <div className='bg-muted p-4 rounded-lg'>
                <div className='flex items-center justify-between mb-2'>
                  <p className='text-sm font-medium'>Endpoint</p>
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() =>
                      copyToClipboard(`https://${endpoint.endpoint}`)
                    }
                  >
                    <Copy size={16} className='mr-2' />
                    Copy
                  </Button>
                </div>
                <code className='text-sm'>{endpoint.endpoint}</code>
              </div>

              <div className='space-y-4'>
                <h3 className='text-l font-medium text-gray-500'>Parameters</h3>
                <div>
                  <label className='text-sm font-medium mb-2 block'>
                    url* -
                    <span className='text-muted-foreground ml-1'>
                      (e.g., {endpoint.exampleUrl})
                    </span>
                  </label>
                  <div className='flex gap-2'>
                    <Input
                      placeholder='Enter URL to download'
                      value={inputUrls[endpoint.id] || ''}
                      onChange={(e) =>
                        setInputUrls((prev) => ({
                          ...prev,
                          [endpoint.id]: e.target.value,
                        }))
                      }
                    />
                    <Button
                      onClick={() => handleTest(endpoint.id, endpoint.endpoint)}
                      disabled={loadingStates[endpoint.id]}
                    >
                      {loadingStates[endpoint.id] ? 'Testing...' : 'Test'}
                    </Button>
                  </div>
                </div>

                {results[endpoint.id] && (
                  <div>
                    <div className='flex items-center justify-between mb-2'>
                      <h3 className='text-lg font-medium'>Result:</h3>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => copyToClipboard(results[endpoint.id])}
                      >
                        <Copy size={16} className='mr-2' />
                        Copy
                      </Button>
                    </div>
                    <pre className='bg-muted p-4 rounded-md overflow-x-auto max-h-96'>
                      <code>{results[endpoint.id]}</code>
                    </pre>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Footer />
    </div>
  );
}
