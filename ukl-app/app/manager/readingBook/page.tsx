import BookCard from "./bookItem";

export default function BookList() {
    const books = [
        {
            title: "Seporsi Mie Ayam Sebelum Mati",
            author: "Brian Khrisna",
            totalPages: 220,
            cover: "/miayam.png",
        },
        {
            title: "Sejarah Dunia Yang Disembunyikan",
            author: "Jonathan Black",
            totalPages: 636,
            cover: "/sejarah.png",
        },
        {
            title: "100 Dosa Besar Jok",
            author: "FUFUFAFA",
            totalPages: 6969,
            cover: "/yntkts.png",
        },
    ];

    return (
        <div className="p-6 flex flex-col gap-4">

            {/* HEADER */}
            <div className="grid grid-cols-4 font-semibold text-gray-600 p-3 gap-10">
                <p>Cover</p>
                <p>Title</p>
                <p>Author</p>
                <p>Total Pages</p>
            </div>

            {books.map((b, i) => (
                <BookCard
                    key={i}
                    title={b.title}
                    author={b.author}
                    cover={b.cover}
                    totalPages={b.totalPages}
                />
            ))}
        </div>
    );
}
