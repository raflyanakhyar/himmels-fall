export default function Footer() {
  return (
    <div className="bg-footer flex flex-row justify-around py-[3.1rem]">
      <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="w-[32.2%] flex justify-end items-center">
        <img className="w-[50%] mr-12" src="/footer/logo_footer.svg" />
      </button>
      <div className="flex items-center w-[47.8%]">
        <p className="text-center text-[1.05rem] text-faq">PROJECT: HIMMELSS’ FALL. All Rights Reserved.</p>
      </div>
      <div className="w-[20%]">
        <div className="flex items-center justify-start h-full">
          <a className="flex items-center h-full mx-3" href="https://twitter.com/himmelsfall_nft" target="_blank">
            <img className="object-contain w-4/5" src="/footer/twitter_footer.svg" />
          </a>
          <a className="flex items-center h-full mx-3" href="https://discord.gg/BdyEQzSZ" target="_blank">
            <img className="object-contain w-4/5" src="/footer/discord_footer.svg" />
          </a>
        </div>
      </div>
    </div>
  )
}
