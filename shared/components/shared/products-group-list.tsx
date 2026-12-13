'use client'

import { cn } from '@/shared/lib/utils'
import { Title } from './title'
import { ProductCard } from '.'
import { RefObject, useEffect, useRef } from 'react'
import { useIntersection } from 'react-use'
import { useCategoryStore } from '@/shared/store/category'

interface Props {
    title: string
    items: any[]
    categoryId: number
    className?: string
    listClassName?: string
}

export const ProductGroupList = ({
    className,
    categoryId,
    items,
    title,
    listClassName,
}: Props) => {
    const setActiveCategoryId = useCategoryStore((state) => state.setActiveId)
    const intersectionRef = useRef(null)
    const intersection = useIntersection(
        intersectionRef as unknown as RefObject<HTMLElement>,
        {
            threshold: 0.4,
        }
    )

    useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveCategoryId(categoryId)
        }
    }, [categoryId, intersection?.isIntersecting, title])
    return (
        <div className={className} id={title} ref={intersectionRef}>
            <Title text={title} size="lg" className="font-extrabold mb-5" />

            <div className={cn('grid grid-cols-3 gap-12.5', listClassName)}>
                {items.map((product, i) => (
                    <ProductCard
                        key={product.id}
                        // key={i}
                        id={product.id}
                        name={product.name}
                        imageUrl={product.imageUrl}
                        price={product.items[0].price}
                    />
                ))}
            </div>
        </div>
    )
}
