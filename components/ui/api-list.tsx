'use client'

import React from 'react'
import { useOrigin } from '@/hooks/use-origin'
import { useParams } from 'next/navigation'
import { ApiAlert } from './api-alert'

interface ApiListProps {
    namaIndikator: string
    idIndikator: string
}

const ApiList: React.FC<ApiListProps> = ({ namaIndikator, idIndikator }) => {
    // pastikan nama key sama dengan nama folder dinamis, contoh: [storeId]
    const { storeId } = useParams() as { storeId: string }   // ganti jika foldermu beda

    const origin = useOrigin()
    const baseUrl = storeId ? `${origin}/api/${storeId}` : `${origin}/api/<storeId>`

    return (
        <>
            <ApiAlert title="GET" variant="public" description={`${baseUrl}/${namaIndikator}`} />
            <ApiAlert title="GET" variant="public" description={`${baseUrl}/${namaIndikator}/{${idIndikator}}`} />
            <ApiAlert title="POST" variant="admin" description={`${baseUrl}/${namaIndikator}`} />
            <ApiAlert title="PATCH" variant="admin" description={`${baseUrl}/${namaIndikator}/{${idIndikator}}`} />
            <ApiAlert title="DELETE" variant="admin" description={`${baseUrl}/${namaIndikator}/{${idIndikator}}`} />
        </>
    )
}

export default ApiList
