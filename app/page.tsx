import ProductBlock from "@/app/components/ProductBlock";
import Footer from "@/app/components/Footer";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[url('/pexels-icon0-220634.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto p-4">
            <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ProductBlock
                    title="Мясо"
                    description="Свежее мясо и деликатесы"
                    href="/meat"
                />
                <ProductBlock
                    title="Рыба"
                    description="Рыба и морепродукты"
                    href="/fish"
                />
                <ProductBlock
                    title="Полуфабрикаты"
                    description="Готовые продукты и полуфабрикаты"
                    href="/ready"
                />
                <ProductBlock
                    title="Продукты"
                    description="Овощи, фрукты, бакалея"
                    href="/groceries"
                />
            </div>
        </div>
            <Footer />
        </div>
    );
}