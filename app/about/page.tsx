export default function AboutPage() {
    return (
        <div className="min-h-screen pt-28 pb-20 px-4 bg-white/80 backdrop-blur-md">
            <div className="max-w-4xl mx-auto">

                <h1 className="text-4xl font-bold text-gray-800 mb-6">О нас</h1>

                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Мы — магазин свежих продуктов, который ставит качество и вкус на первое место.
                    Ежедневно мы отбираем лучшие товары у проверенных поставщиков, чтобы вы могли
                    наслаждаться свежестью и натуральностью в каждом блюде.
                </p>

                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Наша миссия — предоставить честный продукт, доступный каждому. Мы стремимся
                    обеспечить высокий уровень сервиса, быстрый заказ и удобную доставку.
                </p>

                <div className="grid sm:grid-cols-3 gap-6 mt-10">
                    <div className="p-6 bg-white shadow-md rounded-2xl text-center">
                        <h3 className="dark:text-black text-xl font-semibold mb-2">10+ лет</h3>
                        <p className="text-gray-600">Работы на рынке</p>
                    </div>

                    <div className="p-6 bg-white shadow-md rounded-2xl text-center">
                        <h3 className=" dark:text-black text-xl font-semibold mb-2">1000+</h3>
                        <p className="text-gray-600">Довольных клиентов</p>
                    </div>

                    <div className="p-6 bg-white shadow-md rounded-2xl text-center">
                        <h3 className="dark:text-black  text-xl font-semibold mb-2">300+</h3>
                        <p className="text-gray-600">Ежедневных заказов</p>
                    </div>
                </div>

            </div>
        </div>
    );
}