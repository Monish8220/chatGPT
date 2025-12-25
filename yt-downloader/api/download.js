import ytdl from 'ytdl-core';

export default async function handler(req, res) {
  const { url, format, quality } = req.query;

  if (!url || !ytdl.validateURL(url)) {
    res.status(400).send("Invalid URL");
    return;
  }

  try {
    if (format === "video") {
      res.setHeader('Content-Disposition', `attachment; filename="video.mp4"`);
      ytdl(url, { quality: quality || 'highestvideo' }).pipe(res);
    } else {
      res.setHeader('Content-Disposition', `attachment; filename="audio.mp3"`);
      ytdl(url, { quality: 'highestaudio' }).pipe(res);
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error downloading video/audio");
  }
}
