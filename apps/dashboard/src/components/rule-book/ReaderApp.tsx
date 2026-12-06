import React, { useEffect, useState } from 'react'
import PageReader from '../index-003/components/PageReader'
import { manualSections } from '../index-003/data/manualData'

interface ReaderAppProps {
    sectionId: string
}

export default function ReaderApp({ sectionId }: ReaderAppProps) {
    const section = manualSections.find((s) => s.id === sectionId)
    const [itemId, setItemId] = useState<string | null>(null)

    useEffect(() => {
        const hash = window.location.hash.replace('#', '')
        if (hash) {
            setItemId(hash)
        }
    }, [])

    const items = section?.items || []
    const currentItem = itemId ? items.find((i) => i.id === itemId) : items[0]

    if (!currentItem) {
        return <div className="p-8 font-mono">Archive entry not found.</div>
    }

    const handleBack = () => {
        window.location.href = '/matter'
    }

    const handleNextPage = () => {
        const currentIndex = items.findIndex((i) => i.id === currentItem.id)
        if (currentIndex < items.length - 1) {
            const nextId = items[currentIndex + 1].id
            window.location.hash = nextId
            setItemId(nextId)
            window.scrollTo(0, 0)
        }
    }

    const handlePrevPage = () => {
        const currentIndex = items.findIndex((i) => i.id === currentItem.id)
        if (currentIndex > 0) {
            const prevId = items[currentIndex - 1].id
            window.location.hash = prevId
            setItemId(prevId)
            window.scrollTo(0, 0)
        }
    }

    const hasNext =
        items.findIndex((i) => i.id === currentItem.id) < items.length - 1
    const hasPrev = items.findIndex((i) => i.id === currentItem.id) > 0

    return (
        <div className="min-h-screen bg-[#f9f9f9] text-[#1b1b1b] flex flex-col justify-between selection:bg-blood-red selection:text-white">
            <div className="h-2 bg-[#1b1b1b]" />
            <main className="flex-grow w-full max-w-7xl mx-auto py-6">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <PageReader
                        item={currentItem}
                        onBackToIndex={handleBack}
                        onNextPage={handleNextPage}
                        onPrevPage={handlePrevPage}
                        hasNext={hasNext}
                        hasPrev={hasPrev}
                    />
                </div>
            </main>
        </div>
    )
}
