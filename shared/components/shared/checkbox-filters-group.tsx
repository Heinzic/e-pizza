'use client'

import { ChangeEvent, useState } from 'react'
import { Input, Skeleton } from '../ui'
import { FilterChecboxProps, FilterCheckbox } from './filter-checkbox'
import { cn } from 'cn'

type Item = FilterChecboxProps

interface Props {
    title: string
    items: Item[]
    defaultItems?: Item[]
    limit?: number
    loading?: boolean
    searchInputPlaceholder?: string
    onClickCheckbox?: (id: string) => void
    defaultValue?: string[]
    selected?: Set<string>
    className?: string
    name?: string
}

export const CheckboxFiltersGroup = ({
    items,
    title,
    className,
    defaultItems,
    name,
    defaultValue,
    limit = 5,
    selected,
    onClickCheckbox,
    searchInputPlaceholder = 'Поиск...',
    loading,
}: Props) => {
    const [showAll, setShowAll] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const onChangeSearchInput = (
        e: ChangeEvent<HTMLInputElement, HTMLInputElement>
    ) => {
        setSearchValue(e.target.value)
    }

    if (loading) {
        return (
            <div className={className}>
                <p className="font-bold mb-3">{title}</p>
                {...Array(limit)
                    .fill(0)
                    .map((_, index) => (
                        <Skeleton key={index} className="h-6 mb-4 rounded-lg" />
                    ))}
                <Skeleton className="w-7 h-6 mb-4 rounded-lg" />
            </div>
        )
    }
    const list = showAll
        ? items.filter((item) =>
              item.text.toLowerCase().includes(searchValue.toLocaleLowerCase())
          )
        : (defaultItems || items).slice(0, limit)

    return (
        <div className={className}>
            <p className="font-bold mb-3">{title}</p>

            {showAll && (
                <div className="mb-5">
                    <Input
                        onChange={onChangeSearchInput}
                        placeholder={searchInputPlaceholder}
                        className="bg-gray-50 border-none"
                    />
                </div>
            )}

            <div
                className={cn(
                    'flex flex-col gap-4 max-h-96 pr-2 scrollbar',
                    showAll && 'overflow-auto '
                )}
            >
                {list.map((item, i) => (
                    <FilterCheckbox
                        key={i}
                        text={item.text}
                        value={item.value}
                        endAdornment={item.endAdornment}
                        checked={selected?.has(item.value)}
                        onCheckedChange={() => onClickCheckbox?.(item.value)}
                        name={name}
                    />
                ))}
            </div>

            {items.length > limit && (
                <div
                    className={
                        showAll ? 'border-t border-t-neutral-100 mt-4' : ''
                    }
                >
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="text-primary mt-3 cursor-pointer"
                    >
                        {showAll ? 'Скрыть' : '+ Показать все'}
                    </button>
                </div>
            )}
        </div>
    )
}
