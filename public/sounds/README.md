# Typewriter Sound Effects

To enhance the typewriter experience with authentic sounds, download free typewriter sound effects and place them in this directory.

## Recommended Sources (Free & Royalty-Free):

1. **Pixabay** - https://pixabay.com/sound-effects/search/typewriter/
   - Download: keystrike.mp3 (mechanical key press sound)
   - Download: carriage-return.mp3 (bell/ding sound)

2. **Mixkit** - https://mixkit.co/free-sound-effects/typewriter/
   - Multiple typewriter sound variations available

3. **Freesound** - https://freesound.org/search/?q=typewriter
   - Community-uploaded typewriter sounds

## File Names Expected:

- `keystrike.mp3` - Individual key press sound
- `carriage-return.mp3` - Carriage return bell/ding

## How to Add Sounds:

1. Download the sound files from the sources above
2. Rename them to match the expected file names
3. Place them in this `/public/sounds/` directory
4. The application will automatically use them

## Code Integration:

Once you add the files, update the audio source paths in `src/components/Typewriter.tsx`:

```javascript
keyStrikeAudioRef.current.src = '/sounds/keystrike.mp3';
carriageReturnAudioRef.current.src = '/sounds/carriage-return.mp3';
```

Currently, the app uses fallback beep sounds. Replace with authentic typewriter sounds for the best experience!
