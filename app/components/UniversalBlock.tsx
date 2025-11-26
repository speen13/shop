// import Image from "next/image";
//
// interface UniversalBlockProps {
//     image: string;
//     text: string;
// }
//
// export default function UniversalBlock({ image, text }: UniversalBlockProps) {
//     return (
//         <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-white rounded-xl shadow-md mt-24">
//             <Image
//                 src={image}
//                 alt="Block image"
//                 width={500}
//                 height={350}
//                 className="rounded-lg object-cover"
//             />
//
//             <p className="text-gray-700 text-lg">{text}</p>
//         </div>
//     );
// }

import Image from "next/image";

interface UniversalBlockProps {
    image: string;
    text: string;
}

export default function UniversalBlock({ image, text }: UniversalBlockProps) {
    return (
        <div className="flex flex-col md:flex-row items-center gap-4 p-4 bg-white rounded-lg shadow mt-24">
            <Image
                src={image}
                alt="Block image"
                width={300}
                height={200}
                className="rounded-md object-cover"
            />

            <p className="text-gray-700 text-base leading-snug">
                {text}
            </p>
        </div>
    );
}