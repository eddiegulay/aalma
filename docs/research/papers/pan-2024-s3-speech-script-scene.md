# S3: Speech, Script and Scene driven Head and Eye Animation

Yifang Pan, Rishabh Agrawal, Karan Singh (2024). S3: Speech, Script and Scene driven Head and Eye Animation. ACM Trans. Graph. 43(4), Article 47, 12 pages.

- **Link:** https://dgp.toronto.edu/projects/s3-conversational-gaze/S3_Gaze_Animation/paper_pdf.pdf
- **DOI:** https://doi.org/10.1145/3658172
- **Licence:** Publisher copyright (© 2024 owner/author(s), publication rights licensed to ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A hybrid of rules and learned parts compared favourably with two fully learned head and eye systems.** 36 users, 31 kept (6 facial animators, 6 other animators, 19 lay viewers); significance shown only in a figure. Who: 31 users. How: 4 point forced choice.
- **Viewer comments name what looked fake in learned head and eye motion.** comments, no number. Who: 31 users. How: free comments on Le 2012 (first three) and Jin 2019 (last two).
- **Always staring matched the real gaze state most of the time, but timing from chance rates did worse than staring.** Accuracy: stare 0.63, statistical 0.47, S3 0.79; overlap (IOU): 0.00, 0.23, 0.36. Who: 111 audition videos. How: prediction against recorded gaze.

## Keep in mind

- "compared favourably against both" seen; 36 users less 5 dropped = 31.
- Jin et al. drew "static eyes" and "robotic" head movement; Le et al. "too smoothed". The word fake is not in the paper.

## Used in Aalma for

- Background only. No value in `motion-spec.json` or `physics-spec.json` rests on it.
