export default function Lore() {
  return (
    <div id="lore" className="relative h-[63rem]">
      <img className="absolute z-0 w-full h-full bg-map" src="/lore/wave.png" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full">
        <div className="w-1/2 text-[2.4rem] font-bold text-center">
          THE WAR WILL BEGIN
        </div>
        <div className="w-1/2 pt-6 text-center font-medium text-[0.9rem]">
        Hundred years before this time, in this fantasy land every races live together in one kingdom, Himmels’.
        But something happen, a mysterious group who hate a peace in this land, make problems to seperate this kingdom to live each per race.
        Because the true power of Himmels’ Kingdom will come out when every races unite.
        </div>
        <div className="w-1/2 pt-4 text-center font-medium text-[0.9rem]">
        In this time, Himmels’ Land seperated became 5 kingdom, where every race live on each kingdom.
        Unfortunely it’s not enough for the mysterious group, they triggered war in this land.
        Every single race kingdom is prepared for this war and made army from all kind of individuals.
        </div>
        <img className="pt-6 object-contain w-[55%]" src="/lore/map.png" />
      </div>
    </div>
  )
}

