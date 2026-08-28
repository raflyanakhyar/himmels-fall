import Head from "next/head"
import Navbar from "../components/navbar"
import Description from "../components/description"
import Lore from "../components/lore"
import Races from "../components/races"
import Perks from "../components/perks"
import Roadmap from "../components/roadmap"
import Showcase from "../components/showcase"
import Team from "../components/team"
import FAQ from "../components/faq"
import Footer from "../components/footer"
import LoadingScreen from "../components/loadingScreen"
import { useEffect, useState } from 'react'


export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let loading_screen = setTimeout(() => {
      setLoading(false)
      document.body.style.overflow = 'visible'
    }, 2000)
    return () => clearTimeout(loading_screen)
  }, [])

  return (
    <>
      <Head>
        <title>Himmels' Fall</title>
        <link rel="icon" href="/logo_header.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
        <link href="https://fonts.googleapis.com/css2?family=Kodchasan:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet"></link>
      </Head>

      {loading && <LoadingScreen />}
      {/* <LoadingScreen /> */}
      <Description />
      <Navbar />
      <Showcase />
      <Lore />
      <Races />
      <Perks />
      <Roadmap />
      <Team />
      <FAQ />
      <Footer />
    </>
  )
}