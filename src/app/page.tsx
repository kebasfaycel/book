import { Fragment } from "react"
import { Bookshelf, type ShelfBook } from "@/components/bookshelf"

// 10 empty pages, using the original page classes so each one
// takes a full column in the open spread.
const emptyPages = (
  <>
    {Array.from({ length: 10 }, (_, i) => (
      <Fragment key={i}>
        <div
          className={
            i === 0
              ? "flex min-h-full min-w-0 flex-col justify-center px-1 py-4 [break-inside:avoid] min-[400px]:px-2 min-[400px]:py-5 sm:py-6"
              : "flex min-h-full min-w-0 flex-col justify-center px-1 py-4 [break-before:column] [break-inside:avoid] min-[400px]:px-2 min-[400px]:py-5 sm:py-6"
          }
        />
      </Fragment>
    ))}
  </>
)

// One empty book: a title (set in the Harry Potter font via `font-harry`
// on the cover), no author, 10 blank pages. Change `title` to rename it.
const emptyBook: ShelfBook = {
  id: "book",
  title: "Book Title",
  author: "",
  cloth: "#253755",
  foil: "#e9d7a8",
  height: 320,
  width: 44,
  blurb: "",
  content: emptyPages,
}

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center overflow-hidden bg-black">
      <Bookshelf books={[emptyBook]} series="" />
    </main>
  )
}
