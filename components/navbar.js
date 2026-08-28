import React, { useState, useEffect } from 'react'

export default function Navbar() {

  const [scrollPosition, setScrollPosition] = useState(0)
  const [current, setCurrent] = useState('desc')
  const [section, setSection] = useState([
    {
      id: 'navbar',
      position: 0,
    },
    {
      id: 'lore',
      name: 'Lore',
      position: 0,
    },
    {
      id: 'races',
      name: 'Races',
      position: 0,
    },
    {
      id: 'perks',
      name: 'Perks',
      position: 0,
    },
    {
      id: 'roadMap',
      name: 'Road Map',
      position: 0,
    },
    {
      id: 'faq',
      name: 'FAQ',
      position: 0,
    },
  ])

  const handleScroll = () => {
    const position = scrollY
    setScrollPosition(position)

    if (position >= section[5].position || position + window.innerHeight >= document.body.scrollHeight) setCurrent('faq')
    else if (position >= section[4].position) setCurrent('roadMap')
    else if (position >= section[3].position) setCurrent('perks')
    else if (position >= section[2].position) setCurrent('races')
    else if (position >= section[1].position) setCurrent('lore')
    else setCurrent('desc')
  }

  const setPosition = () => {
    let temp = [...section]
    temp.map(sect => (sect.id == 'navbar' ? sect.position = document.getElementById(sect.id).offsetTop : sect.position = document.getElementById(sect.id).offsetTop - document.getElementById('navbar').clientHeight))
    setSection([...temp])
  }

  const handleClick = (position) => {
    window.scrollTo({ top: position + 1, behavior: 'smooth' })
  }

  useEffect(() => {
    setPosition()
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [section])

  const [walletAddress, setWalletAddress] = useState(null)

  const walletConnected = async () => {
    try {
      const { solana } = window
      if (solana && solana.isPhantom) {
        const response = await solana.connect({ onlyIfTrusted: true })
        setWalletAddress(response.publicKey.toString())
      }
      else alert('Solana object not found! Get a Phantom Wallet👻')
    } catch (error) {
      console.log(error)
    }
  }

  const connectWallet = async () => {
    const { solana } = window
    if (solana) {
      const response = await solana.connect()
      setWalletAddress(response.publicKey.toString())
    }
  }

  useEffect(() => {
    const onLoad = async () => {
      await walletConnected()
    }
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      {scrollPosition > section[0].position && <div className="h-[9vh]"></div>}
      <div id="navbar" className={"w-full bg-header h-[9vh] " + (scrollPosition > section[0].position && "fixed z-20 top-0")}>
        <div className="flex items-center justify-between h-full pr-5">
          <button className="w-1/6" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <img className="object-contain w-full" src="/navbar/logo_navbar.svg" />
          </button>
          <div className="flex justify-between w-1/3 text-center">
            {section.map((sect, i) => (
              sect.id != 'navbar' &&
              <button key={i} onClick={() => { handleClick(sect.position) }} className={"text-white hover:text-gray-400 " + (current == sect.id && "mt-[0.5vh]")}>
                <p>{sect.name}</p>
                <div className={"w-full bg-gray-400 rounded-full " + (current == sect.id && "h-[0.5vh]")}></div>
              </button>
            ))}
          </div>
          <div className="w-1/4"></div>
          <div className="w-1/6">
            <div className="flex items-center justify-between">
              <a href="https://twitter.com/himmelsfall_nft" target="_blank">
                <img className="object-contain w-4/5" src="/navbar/twitter_navbar.svg" />
              </a>
              <a href="https://discord.gg/BdyEQzSZ" target="_blank">
                <img className="object-contain w-4/5" src="/navbar/discord_navbar.svg" />
              </a>
              <button onClick={connectWallet} className="w-[8rem] px-6 py-1 text-lg font-medium bg-white rounded-full">{walletAddress ? walletAddress.substring(0,3)+"..."+walletAddress.substring(walletAddress.length-3,walletAddress.length) : 'Connect'}</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}