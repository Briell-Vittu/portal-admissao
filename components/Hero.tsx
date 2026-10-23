import { site } from "@/config/site";

export function Hero(){
    return (
        <section className="flex flex-col items-center justify-center gap-4 py-24 text-center">
                <h1 className="text-4xl font-bold">{site.name}</h1>
                <p className="max-w-md text-lg text-muted-foreground">
                    {site.description}
                </p>
        </section>

    )
}