export default function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return <img className={"logo " + className} src={light ? "/logo/she-light.svg" : "/logo/she.svg"} alt="S.H.E" width={3135} height={2004} />;
}
