// import logo1 from "../../public/images/logo1.png";



export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img
        className="h-16 w-16 md:w-14 lg:h-20 lg:w-20 object-contain rounded-xl  p-1"
        src="/images/logo%203.png"
        alt="AYZO Logo"
      />

      <div className="leading-tight">
        <div className="font-extrabold tracking-tight text-[12px] sm:text-base md:text-lg">
          Constriction Machinery
          <br className=" block md:hidden"/>&nbsp;& spare-part import
        </div>
        <div className="text-xs sm:text-sm text-slate-400">Heavy Machinery Parts</div>
      </div>
    </div>
  );
}
