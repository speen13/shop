
export default function ContactsPage() {
    return (
        <div className="min-h-screen pt-28 pb-20 px-4 bg-white/80 backdrop-blur-md">
            <div className="max-w-4xl mx-auto">

                <h1 className="text-4xl font-bold text-gray-800 mb-6">Контакты</h1>
                <p className="text-lg text-gray-700 mb-8">
                    Если у вас есть вопросы — мы всегда на связи. Свяжитесь с нами удобным способом.
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="p-6 bg-white shadow-md rounded-2xl">
                        <h2 className="dark:text-black  text-2xl font-semibold mb-4">Связаться с нами</h2>
                        <p className="text-gray-700 mb-3">
                            📍 <strong>Адрес:</strong> г. Киев, ул. Продуктовая, 12
                        </p>
                        <p className="text-gray-700 mb-3">
                            📞 <strong>Телефон:</strong> <a href="tel:+380000000000" className="text-blue-600 underline">+380 00 000 00 00</a>
                        </p>
                        <p className="text-gray-700 mb-3">
                            ✉️ <strong>Email:</strong> <a href="mailto:info@shop.com" className="text-blue-600 underline">info@shop.com</a>
                        </p>
                        <p className="text-gray-700">
                            🕒 <strong>График:</strong> ежедневно, 08:00–22:00
                        </p>
                    </div>

                    <div className="p-6 bg-white shadow-md rounded-2xl">
                        <h2 className="dark:text-black  text-2xl font-semibold mb-4">Мы в мессенджерах</h2>
                        <div className="flex flex-col gap-3 text-lg">
                            <a className="text-blue-600 underline" href="https://t.me/">Telegram</a>
                            <a className="text-purple-600 underline" href="#">Viber</a>
                            <a className="text-indigo-600 underline" href="#">Instagram</a>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}