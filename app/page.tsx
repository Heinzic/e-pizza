import {
    Container,
    Filters,
    ProductCard,
    ProductGroupList,
    Title,
    TopBar,
} from '@/shared/components/shared'

export default function Home() {
    return (
        <>
            <Container className="mt-10">
                <Title text="Все пиццы" size="lg" className="font-extrabold" />
            </Container>
            <TopBar />
            <Container className="pb-14 mt-10">
                <div className="flex gap-20">
                    {/* Фильтрация */}
                    <div className="w-62.5">
                        <Filters />
                    </div>

                    {/* Список товаров */}
                    <div className="flex-1">
                        <div className="flex flex-col gap-16">
                            <ProductGroupList
                                title="Пиццы"
                                items={[
                                    {
                                        id: 1,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 2,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 3,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 4,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 5,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                ]}
                                categoryId={1}
                            />

                            <ProductGroupList
                                title="Комбо"
                                items={[
                                    {
                                        id: 1,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 2,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 3,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 4,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                    {
                                        id: 5,
                                        name: 'Тереяки',
                                        imageUrl:
                                            'https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png',
                                        price: 399,
                                        items: [{ price: 550 }],
                                    },
                                ]}
                                categoryId={2}
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </>
    )
}
