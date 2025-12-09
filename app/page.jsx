
export default function Home() {
  return (
    <div className="h-[44vh] flex justify-center flex-col items-center text-white">
      <div className="font-bold text-3xl">Buy Me a Chai</div>
      <p>
        A crowdfunding platform for creators. Get funded by your fans and followers. Start now!
      </p>
      <div>
         <button type="button" className="rounded-2xl text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
           Start now!
         </button>
         <button type="button" className="mx-3 rounded-2xl text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
           Read more
         </button>
      </div>
      <div className="text-white">
         <h1>Your fans can buy you a Chai</h1>
         <div>
           <p>Fund yourself</p>
         </div>
      </div>
    </div>
  )
}
