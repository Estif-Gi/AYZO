// import logo1 from "../../public/images/logo1.png";



export default function Logo() {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <img
        className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-20 lg:w-20 object-contain rounded-xl p-1"
        src="/images/logo%203.png"
        alt="AYZO Logo"
      />

      <div className="leading-tight gap-0">
        <div className="font-extrabold tracking-tight text-[12px] sm:text-base md:text-lg m-0">
          Constriction Machinery
          <br className=" block md:hidden m-0"/>&nbsp;& spare-part import
        </div>
        <div className="text-xs sm:text-sm text-slate-400 m-0">Heavy Machinery Parts</div>
      </div>
    </div>
  );
}
