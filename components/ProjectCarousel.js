'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';

// Project images: swipe, arrows, keyboard or thumbnails. A single image shows without controls.
export default function ProjectCarousel({ images, title }) {
  const [index, setIndex] = useState(0);
  const track = useRef(null);
  const thumbs = useRef(null);
  const settle = useRef(null);
  const many = images.length > 1;

  const go = (n) => {
    const i = (n + images.length) % images.length;
    setIndex(i);
    track.current.scrollTo({ left: i * track.current.clientWidth });
  };

  // After a swipe, work out which image the track stopped on.
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = track.current;
      if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
    }, 120);
  };

  // Stay on the same image when the window is resized or a phone is turned.
  const current = useRef(0);
  useEffect(() => { current.current = index; }, [index]);
  useEffect(() => {
    const el = track.current;
    const ro = new ResizeObserver(() => {
      clearTimeout(settle.current);
      el.scrollTo({ left: current.current * el.clientWidth, behavior: 'instant' });
    });
    ro.observe(el);
    return () => { ro.disconnect(); clearTimeout(settle.current); };
  }, []);

  // Keep the current thumbnail in view without moving the page.
  useEffect(() => {
    const strip = thumbs.current;
    const t = strip?.children[index];
    if (t) strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2 });
  }, [index]);

  const onKeyDown = (e) => {
    if (!many || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    go(index + (e.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={`${title}: project images`} onKeyDown={onKeyDown}>
      <div className="carousel-stage">
        <div className="carousel-track" ref={track} onScroll={onScroll}>
          {images.map((g, i) => {
            const loading = Math.abs(i - index) <= 1 ? 'eager' : 'lazy';
            return (
              <a key={g.key} href={g.url} target="_blank" rel="noopener noreferrer" className="carousel-slide" tabIndex={i === index ? 0 : -1} aria-hidden={i !== index} aria-label={`Open full size: ${g.alt}`}>
                <img className="carousel-blur" src={g.url} alt="" loading={loading} />
                <img src={g.url} alt={g.alt} loading={loading} />
              </a>
            );
          })}
        </div>
        {many && (
          <>
            <button type="button" className="carousel-btn prev" aria-label="Previous image" onClick={() => go(index - 1)}><Icon name="arrow" size={20} /></button>
            <button type="button" className="carousel-btn next" aria-label="Next image" onClick={() => go(index + 1)}><Icon name="arrow" size={20} /></button>
            <span className="carousel-count" aria-live="polite">{index + 1} / {images.length}</span>
          </>
        )}
      </div>
      {many && (
        <div className="carousel-thumbs" ref={thumbs}>
          {images.map((g, i) => (
            <button type="button" key={g.key} className={i === index ? 'on' : ''} aria-label={`Show image ${i + 1}`} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)}>
              <img src={g.url} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
