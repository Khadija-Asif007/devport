import Image from "next/image";

export default function ProjectCard({ title, desc, img }: { title: string; desc: string; img: string }) {
  return (
    <div className="bg-[#1a1a1a] rounded-2xl p-4 hover:shadow-lg hover:scale-105 transition">
      <Image src={img} alt={title} width={400} height={250} className="rounded-lg mb-4" />
      <h3 className="text-xl font-semibold text-blue-400">{title}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
