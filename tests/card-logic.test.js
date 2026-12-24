const test = require("node:test");
const assert = require("node:assert/strict");

const {
  normalizeConfig,
  nextDodgeState,
  computeSafeDodgePosition,
} = require("../card-logic.js");

test("normalizeConfig fills safe defaults and hides empty photo/music", () => {
  const cfg = normalizeConfig({
    recipientName: "Em yêu",
    photoUrl: "   ",
    musicUrl: "",
  });

  assert.equal(cfg.recipientName, "Em yêu");
  assert.equal(cfg.hasPhoto, false);
  assert.equal(cfg.hasMusic, false);
  assert.ok(Array.isArray(cfg.pleadingMessages));
  assert.ok(cfg.pleadingMessages.length > 0);
  assert.ok(cfg.dateTicket.time.length > 0);
});

test("normalizeConfig enables photo and music when non-empty paths are provided", () => {
  const cfg = normalizeConfig({
    photoUrl: "./assets/couple.jpg",
    musicUrl: "./assets/bgm.mp3",
  });

  assert.equal(cfg.hasPhoto, true);
  assert.equal(cfg.hasMusic, true);
  assert.equal(cfg.photoUrl, "./assets/couple.jpg");
  assert.equal(cfg.musicUrl, "./assets/bgm.mp3");
});

test("normalizeConfig preserves multi-session dateSessions and places metadata", () => {
  const cfg = normalizeConfig({
    dateSessions: [
      {
        id: "buoi-1",
        title: "Noel",
        places: [
          { name: "Nhà thờ Lớn", image: "./assets/places/nha-tho-lon.jpg" },
          { name: "   " },
        ],
      },
      {
        id: "buoi-2",
        title: "Chụp ảnh",
        places: [],
      },
    ],
  });

  assert.equal(cfg.dateSessions.length, 2);
  assert.equal(cfg.dateSessions[0].hasPlaces, true);
  assert.equal(cfg.dateSessions[0].places.length, 1);
  assert.equal(cfg.dateSessions[0].places[0].name, "Nhà thờ Lớn");
  assert.equal(cfg.dateSessions[1].hasPlaces, false);
  assert.equal(cfg.dateSessions[1].locationButtonLabel, "");
});

test("nextDodgeState cycles pleading messages, caps acceptScale, and marks exhausted at end", () => {
  const msgs = ["Đừng dỗi nữa mà 🥺", "Anh mua trà sữa bù nha 🧋"];

  const step1 = nextDodgeState(0, msgs);
  assert.equal(step1.label, "Đừng dỗi nữa mà 🥺");
  assert.equal(step1.nextIndex, 1);
  assert.equal(step1.exhausted, false);
  assert.ok(step1.acceptScale > 1 && step1.acceptScale <= 1.25);

  const step2 = nextDodgeState(step1.nextIndex, msgs);
  assert.equal(step2.label, "Anh mua trà sữa bù nha 🧋");
  assert.equal(step2.nextIndex, 2);
  assert.equal(step2.exhausted, false);

  const step3 = nextDodgeState(step2.nextIndex, msgs);
  assert.equal(step3.exhausted, true);
  assert.ok(step3.acceptScale <= 1.25);
});

test("computeSafeDodgePosition stays inside bounds and avoids overlapping acceptRect", () => {
  const bounds = { width: 320, height: 140, padding: 8 };
  const btnSize = { width: 110, height: 42 };
  const avoidRect = { x: 10, y: 10, width: 160, height: 48 };

  let seed = 0.13;
  const rng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let i = 0; i < 30; i++) {
    const pos = computeSafeDodgePosition(bounds, btnSize, avoidRect, rng);
    assert.ok(pos.x >= bounds.padding, `x=${pos.x} < padding`);
    assert.ok(
      pos.x + btnSize.width <= bounds.width - bounds.padding,
      `x+w=${pos.x + btnSize.width} exceeds width`
    );
    assert.ok(pos.y >= bounds.padding, `y=${pos.y} < padding`);
    assert.ok(
      pos.y + btnSize.height <= bounds.height - bounds.padding,
      `y+h=${pos.y + btnSize.height} exceeds height`
    );

    const overlapsX =
      pos.x < avoidRect.x + avoidRect.width && pos.x + btnSize.width > avoidRect.x;
    const overlapsY =
      pos.y < avoidRect.y + avoidRect.height && pos.y + btnSize.height > avoidRect.y;
    assert.equal(
      overlapsX && overlapsY,
      false,
      `Dodge position (${pos.x},${pos.y}) overlapped accept button`
    );
  }
});
