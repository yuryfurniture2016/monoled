// Hip, supporting knee, free knee and free ankle in side view.
const poses = [
  [49, 46, 50, 67, 46, 67, 43, 87],
  [46, 47, 54, 67, 47, 67, 40, 87],
  [42, 51, 58, 68, 51, 68, 37, 87],
  [36, 57, 62, 69, 55, 69, 37, 87],
  [34, 64, 63, 70, 56, 70, 37, 87],
  [33, 73, 64, 71, 55, 72, 37, 87],
  [30, 75, 60, 69, 58, 77, 83, 84],
  [29, 78, 59, 68, 57, 75, 84, 72],
  [24, 87, 52, 80, 54, 84, 84, 87],
];
export function pose(i) {
  const [x, y, k, h, a, b, c, d] = poses[i];
  const shoulder = x + (i === 8 ? -6 : 4 + 2 * i),
    top = y - 24;
  const leg = (
    k,
    h,
    u,
    v,
    color,
  ) => `<path d="M${x} ${y} L${k} ${h} ${u} ${v}" stroke="${color}" stroke-width="9"/>
 <g transform="translate(${u} ${v})"><path d="M-4 -5H4L5 0L12 3V5H-4Z" fill="white" stroke="#264575"/><path d="M-5 8H12L14 6M-1 5V8M8 5V8" stroke="#284669" stroke-width="1.5"/></g>`;
  return `<svg viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <rect width="100" height="100" fill="#e1efff"/><path d="M0 95H100" stroke="#86b4ed" stroke-width="2"/>
 ${leg(a, b, c, d, "#5074a6")}${leg(k, h, i === 8 ? 75 : 50, 87, "#102d61")}
 <path d="M${x} ${y - 3}L${shoulder} ${top}" stroke="#ee352b" stroke-width="15"/>
 <circle cx="${shoulder + 2}" cy="${top - 12}" r="8" fill="#ffb28e"/>
 <path d="M${shoulder - 6} ${top - 11}q-1-15 17-5l-12 3v6Z" fill="#162f66"/>
 <path d="M${shoulder} ${top}l16 ${9 - i} 16 -3" stroke="#b91724" stroke-width="6"/><circle cx="${shoulder + 32}" cy="${top + 6 - i}" r="3.7" fill="#122855"/></svg>`;
}
