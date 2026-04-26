import { prisma } from "@/lib/db";

export default async function TestPage() {
    const voices = await prisma.voice.findMany();

    return (
        <div>
            <h1>Voices ({voices.length})</h1>
            <ul className="space-y-4">
                {voices.map((voice) => (
                    <li key={voice.id} className="border p-4">
                        <p className="font-bold">{voice.name} - {voice.variant}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}
