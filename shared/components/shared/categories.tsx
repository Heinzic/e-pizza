'use client'
import { useCategoryStore } from '@/shared/store/category'
import { cn } from 'cn'

interface Props {
    className?: string
}

const cats = [
    { id: 1, name: 'Пиццы' },
    { id: 2, name: 'Комбо' },
    { id: 3, name: 'Закуски' },
    { id: 4, name: 'Коктейли' },
    { id: 5, name: 'Кофе' },
    { id: 6, name: 'Напитки' },
    { id: 7, name: 'Десерты' },
]

export function Categories({ className }: Props) {
    const activeCategoryId = useCategoryStore((state) => state.activeId)
    return (
        <div
            className={cn(
                'inline-flex gap-1 bg-gray-50 p-1 rounded-2xl',
                className
            )}
        >
            {cats.map(({ name, id }) => (
                <a
                    key={id}
                    className={cn(
                        'flex items-center font-bold h-11 rounded-2xl px-5',
                        activeCategoryId === id &&
                            'bg-white shadow-md shadow-gray-200 text-primary'
                    )}
                    href={`/#${name}`}
                >
                    <button>{name}</button>
                </a>
            ))}
        </div>
    )
}
