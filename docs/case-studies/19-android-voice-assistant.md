# An Android voice assistant you can interrupt

Imagine asking a question, hearing the first sentence and realizing you asked the wrong thing. I wanted one tap to stop the answer and let me ask again, even if the phone was still receiving the old reply.

## Why stopping the speaker is only half the job

An answer can be in three places at once. The phone is playing one sentence, another is queued, and the service is still sending text. Muting the speaker alone leaves two ways for the old answer to come back.

I designed the interaction around a conversation turn. When I tap to interrupt, the Android client advances the turn number, stops playback and cancels the request. It discards queued audio. Late text from the previous request carries the old turn number, so the client can ignore it.

| Moment | What the app does |
| --- | --- |
| I ask a question | Android speech recognition produces text. A Python service streams the reply. |
| The first sentence is ready | The client sends it for speech synthesis while more text arrives. |
| I tap to interrupt | The client stops the current audio, clears the queue and listens again. |
| A late reply arrives | The client checks its turn number before displaying or speaking new text. |

## When the voice or input changes

The default playback path streams audio from Qwen3-TTS. If it returns no usable audio, the client tries Kokoro. If that also fails to start, it can use Android’s built-in voice. This fallback addresses speech output. Generating a new answer still requires the service.

A photo changes which model receives that question. The service selects a vision model for the image, then lets the next text-only turn use the normal conversation route.

## Specification

| Component | Implementation |
| --- | --- |
| Client | Kotlin, Android speech recognition, AudioTrack and device text-to-speech |
| Service | Python, streamed text and audio over HTTP |
| Interruption | Tap to stop, cancel the active request and discard stale output |
| Image input | JPEG or PNG with a question for the vision model |

## Evidence

On December 21, 2026, three isolated Python service tests passed with simulated inputs. Each tested a different failure mode.

| Test | Observed result |
| --- | --- |
| Disconnect during a silent reply | The server released the conversation lock and recorded an interruption. |
| Photo followed by text | Only the photo turn requested a vision model. |
| Invalid image input | The service accepted a JPEG fixture and rejected the GIF fixture and malformed input. |

## What I did

I specified how interruption, voice fallback and photo questions should work. I directed the Kotlin and Python implementation with Claude Code and Codex and reviewed the code and tests.

## Limits

The service tests used a simulated gateway and image inputs. They did not measure microphone quality, playback timing, device latency or recovery partway through an audio stream. The interaction requires a tap. Voice-activated interruption remains untested.

## Source

The Android client and Python service are private. The interaction table describes the implementation. The [conversation evaluation](20-conversation-evaluation.md) covers a separate set of tests for agent responses.

## Where else this applies

A caller correcting an account detail or a technician asking about a new photo needs the next answer to address the correction. The same turn check can keep late replies from interfering with that exchange.
