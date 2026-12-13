'use client'

import { cn } from 'cn'
import { Title } from './title'
import { FilterCheckbox } from './filter-checkbox'
import { Input } from '../ui'
import { CheckboxFiltersGroup, RangeSlider } from '.'
import { useFilterIngredients } from '@/hooks/useFilterIngredients'
import { useState } from 'react'

interface Props {
    className?: string
}

interface PriceProps {
    priceFrom: number
    priceTo: number
}

export const Filters = ({ className }: Props) => {
    const { ingredients, loading, onAddId, selectedIds } =
        useFilterIngredients()
    const [prices, setPrice] = useState<PriceProps>({
        priceFrom: 0,
        priceTo: 5000,
    })

    const items = ingredients.map((item) => ({
        value: String(item.id),
        text: item.name,
    }))

    const updatePrice = (name: keyof PriceProps, value: number) => {
        setPrice({
            ...prices,
            [name]: value,
        })
    }

    return (
        <div className={cn('', className)}>
            <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />

            {/* Верхние чекбоксы */}
            <div className="flex flex-col gap-4">
                <FilterCheckbox name="qwe" text="Можно собирать" value="1" />
                <FilterCheckbox name="qwert" text="Новинки" value="2" />
            </div>

            {/* Фильтр цен */}
            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
                <p className="flex gap-3 mb-5">Цена от и до</p>
                <div className="flex gap-3 mb-5">
                    <Input
                        type="number"
                        placeholder="0"
                        min={0}
                        max={1000}
                        value={prices.priceFrom}
                        onChange={(e) =>
                            updatePrice('priceFrom', Number(e.target.value))
                        }
                    />
                    <Input
                        type="number"
                        placeholder="1000"
                        min={100}
                        max={1000}
                        value={prices.priceTo}
                    />
                </div>

                <RangeSlider min={0} max={1000} step={10} value={[0, 1000]} />
            </div>

            <CheckboxFiltersGroup
                title="Ингредиенты"
                className="mt-5"
                limit={6}
                defaultItems={items.slice(0, 6)}
                items={items}
                loading={loading}
                onClickCheckbox={onAddId}
                selectedIds={selectedIds}
                name="ingredients"
            />
        </div>
    )
}
