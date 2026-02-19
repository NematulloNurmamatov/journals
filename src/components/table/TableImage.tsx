'use client';

import { Image } from 'antd'
import React, { useState, useEffect } from 'react'
import { FILE_URL } from '@/constants'
import { ExpandOutlined } from '@ant-design/icons'

interface TableImageProps {
    image: string
    alt?: string
}

const TableImage: React.FC<TableImageProps> = ({ image, alt = 'Image' }) => {
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        setImageError(false);
    }, [image]);

    if (!image || imageError) {
        return (
            <div className="flex items-center justify-center w-[50px] h-[50px] bg-gray-100 border border-ice-blue rounded-full">
                <span className="text-xl font-semibold text-gray-500 uppercase">
                    {alt.charAt(0)}
                </span>
            </div>
        )
    }

    return (
        <div className="flex items-center w-[50px] h-[50px] bg-white border border-ice-blue rounded-full">
            <Image
                src={`${FILE_URL}${image}`}
                alt={alt}
                onError={() => setImageError(true)}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '50%',
                }}
                preview={{
                    mask: (
                        <div
                            style={{
                                position: 'absolute',
                                bottom: '4px',
                                right: '4px',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <ExpandOutlined />
                        </div>
                    ),
                }}
            />
        </div>
    )
}

export default TableImage