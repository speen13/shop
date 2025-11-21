import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-white/80 backdrop-blur-md shadow-inner mt-10">
            <div className="max-w-6xl mx-auto p-4 flex flex-col md:flex-row items-center justify-between text-gray-700">

                <p className="text-sm">© 2025 Все права защищены</p>

                <div className="flex gap-6 text-sm mt-3 md:mt-0">
                    <Link href="/about" className="hover:underline">О нас</Link>
                    <Link href="/contacts" className="hover:underline">Контакты</Link>
                    <Link href="/privacy" className="hover:underline">Политика конфиденциальности</Link>
                </div>

            </div>
        </footer>
    );
}