import { useMemo, useState } from 'react';
import { VideoOff } from 'lucide-react';
import { videos } from '@/data/videos';
import { VideoItem } from '@/types';
import SectionHeading from '@/components/SectionHeading';
import VideoCard from '@/components/VideoCard';
import VideoModal from '@/components/VideoModal';
import Reveal from '@/components/Reveal';

export default function Videos() {
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => ['All', ...Array.from(new Set(videos.map((v) => v.category)))], []);
  const filtered = category === 'All' ? videos : videos.filter((v) => v.category === category);
  const featured = videos.find((v) => v.featured);

  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="container-px">
        <Reveal>
          <SectionHeading
            eyebrow="Videos"
            title="Watch the artistry unfold"
            description="Get-ready-with-me sessions, technique breakdowns and full transformations."
          />
        </Reveal>

        {featured && (
          <Reveal delay={100} className="mt-12">
            <VideoCard video={featured} onPlay={setPlaying} large />
          </Reveal>
        )}

        <div className="flex flex-wrap gap-2 mt-14 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs tracking-wide rounded-full border transition-colors duration-200 ${
                category === cat
                  ? 'bg-wine-500 border-wine-500 text-ivory'
                  : 'border-ink/20 text-ink/65 hover:border-wine-500 hover:text-wine-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-3 text-ink/50">
            <VideoOff size={32} />
            <p>No videos in this category yet — check back soon.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((v) => (
              <VideoCard key={v.id} video={v} onPlay={setPlaying} />
            ))}
          </div>
        )}
      </div>

      <VideoModal video={playing} onClose={() => setPlaying(null)} />
    </div>
  );
}
