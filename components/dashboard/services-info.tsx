// components\dashboard\services-info.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Server, CloudDownload, CloudUpload, Cpu, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ServicesInfo = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      title: 'Artificial Intelligence',
      description: 'Akses beragam macam model AI secara gratis!',
      icon: <Cpu className='h-6 w-6 text-green-500' />,
      href: '/ai-service',
      locked: false,
      color: 'from-green-400 to-blue-500',
    },
    {
      title: 'Downloader Universal',
      description: 'Download media dari banyak platform dengan mudah!',
      icon: <CloudDownload className='h-6 w-6 text-blue-500' />,
      href: '/downloader',
      locked: false,
      color: 'from-blue-400 to-purple-500',
    },
    {
      title: 'Media Uploader',
      description: 'Upload dan simpan media dengan efisien!',
      icon: <CloudUpload className='h-6 w-6 text-purple-500' />,
      href: '/media-uploader',
      locked: false,
      color: 'from-purple-400 to-pink-500',
    },
  ];

  return (
    <div className='flex flex-col gap-8 bg-gradient-to-br from-white-50 to-white rounded-xl'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className='border border-white-100 rounded-xl shadow-lg bg-white'>
          <CardHeader>
            <CardTitle className='text-xl font-bold text-white-800 flex items-center gap-2'>
              <Server className='h-6 w-6 text-blue-600' />
              Base API
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='flex items-center gap-4'>
              <Select defaultValue='main'>
                <SelectTrigger className='w-full border border-white-200 rounded-md p-2 bg-white text-white-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300'>
                  <SelectValue placeholder='Pilih server' />
                </SelectTrigger>
                <SelectContent className='border border-white-100 rounded-md shadow-lg bg-white text-white-800'>
                  <SelectItem value='main' className='p-2 hover:bg-white-50'>
                    https://api.side.my.id - Main Server
                  </SelectItem>
                  <SelectItem
                    value='backup'
                    disabled
                    className='p-2 text-white-400 cursor-not-allowed'
                  >
                    https://backup.sideid.tech - Backup Server
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3'>
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onHoverStart={() => setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
          >
            <Link
              href={service.locked ? '#' : service.href}
              className={
                service.locked ? 'cursor-not-allowed' : 'cursor-pointer'
              }
            >
                <Card
                className={`border-0 rounded-xl shadow-lg h-full overflow-hidden group transition-all duration-300 ${
                  service.locked
                  ? 'bg-gray-50/80'
                  : 'bg-white'
                } hover:shadow-2xl hover:scale-105 transform perspective-1000`}
                >
                <CardHeader className='flex items-center gap-3 relative p-6 backdrop-blur-sm'>
                  <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-15 transition-all duration-500 ease-out`}
                  />
                  <div className='relative z-10 p-2 rounded-lg bg-white/90 shadow-sm'>
                  {service.icon}
                  </div>
                  <CardTitle className='text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600'>
                  {service.title}
                  </CardTitle>
                  {service.locked && (
                  <div className='absolute top-3 right-3 bg-gradient-to-r from-amber-200 to-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg transform rotate-2 backdrop-blur-sm'>
                    Coming Soon
                  </div>
                  )}
                </CardHeader>
                <CardContent className='relative z-10 p-6'>
                  <p className='text-sm text-gray-600 leading-relaxed'>{service.description}</p>
                  {service.locked && (
                  <div className='mt-4 flex items-center justify-center opacity-60'>
                    <Lock className='h-5 w-5 text-gray-400' />
                  </div>
                  )}
                </CardContent>
                <AnimatePresence>
                  {hoveredIndex === index && !service.locked && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className='absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white/80 via-white/50 to-transparent backdrop-blur-[2px]'
                  >
                    <p className='text-gray-700 text-sm font-medium text-center'>
                    Click to explore →
                    </p>
                  </motion.div>
                  )}
                </AnimatePresence>
                </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
