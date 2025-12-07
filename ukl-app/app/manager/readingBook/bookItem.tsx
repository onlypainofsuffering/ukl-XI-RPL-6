"use client";

import { useState } from "react";

type BookItemProps = {
    title: string;
    author: string;
    totalPages: number;
    cover: string;
};

export default function BookItem({ title, author, totalPages, cover }: BookItemProps) {
    const [readPages, setReadPages] = useState(0);

    const handlePlus = () => {
        if (readPages < totalPages) {
            setReadPages(readPages + 1);
        }
    };

    const progressPercent = (readPages / totalPages) * 100;

    return (
        <div className="grid grid-cols-4 bw-full bg-[#113965] rounded-xl p-3 items-center ">

            {/* Cover */}
            <div>
                <img
                    src={cover}
                    alt={title}
                    className="w-16 h-16 object-cover rounded border"
                />
            </div>

            {/* Title */}
            <div className="font-semibold text-[#FAF2E7]">{title}</div>

            {/* Author */}
            <div className="text-[#FAF2E7]">{author}</div>

            {/* Progress */}
            <div className="flex items-center gap-3">

                {/* Progress bar */}
                <div className="w-24 h-2 bg-[#162124] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#FAF2E7]"
                        style={{ width: `${progressPercent}%` }}
                    ></div>
                </div>

                {/* Label */}
                <div className="text-sm text-[#FAF2E7] w-28">
                    {readPages}/{totalPages} pages
                </div>

                {/* Plus button */}
                <button
                    onClick={handlePlus}
                    className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xl text-gray-600 hover:bg-gray-300"
                >
                    +
                </button>
            </div>
        </div>
    );
}
