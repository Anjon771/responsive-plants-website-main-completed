{
  // Which plant fits: [light][watering]
  const pick = [["p3", "p6"], ["p4", "p6"], ["p1", "p5"]];
  const why = { p1: "It loves sun and stores its own water. Once every three weeks is plenty.", p3: "It copes with less light than most and forgives a missed month.", p4: "Bright light, little water. It looks after itself.", p5: "Sun keeps it compact. Let the soil dry before you water again.", p6: "It droops when it's thirsty and gets up again an hour later, so you always know." };
  const $ = (id) => document.getElementById(id); let id;
  const show = () => {
    const f = new FormData($("quiz")), next = pick[f.get("sun")][f.get("wet")], item = SHOP.items.find((i) => i.id === next);
    if (next !== id) { $("fi").src = `img/${item.img}.webp`; $("fi").alt = item.name; $("fi").classList.remove("new"); void $("fi").offsetWidth; $("fi").classList.add("new"); }
    id = next; $("fn").textContent = item.name; $("ft").textContent = why[id]; $("fa").textContent = `Add for $${item.price}`;
  };
  $("quiz").onchange = show; $("quiz").onsubmit = (e) => e.preventDefault(); show();
  $("fa").onclick = () => document.dispatchEvent(new CustomEvent("take", { detail: { id, img: $("fi") } }));
}
