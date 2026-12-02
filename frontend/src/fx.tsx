import { useCountUp } from "./hooks";

export function CountUp({ value }: {value: number }) {
    const v = useCountUp(value);
    return <>{v.toLocaleString()}</>;
}