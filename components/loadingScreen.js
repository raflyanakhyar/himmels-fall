import Head from "next/head"
import { useEffect, useState } from "react"

export default function LoadingScreen() {
  let temp = 0
  const [logo, setLogo] = useState(temp)

  useEffect(() => {
    let spinner = setInterval(() => {
      temp = (temp + 1) % 5
      setLogo(temp)
    }, 200)
    return () => clearInterval(spinner)
  }, [])

  return (
    <>
      <Head>
        <title>Himmels' Fall</title>
        <link rel="icon" href="/logo_bold.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
        <link href="https://fonts.googleapis.com/css2?family=Kodchasan:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet"></link>
      </Head>

      <div className="fixed z-50 flex flex-col justify-center items-center w-full h-full bg-gray-100">
        <img className="object-contain w-[7%] mb-5" src={"/loading/" + logo + ".png"}></img>
      </div>
    </>
  )
}
