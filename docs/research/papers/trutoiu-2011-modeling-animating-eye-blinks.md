# Modeling and Animating Eye Blinks

Laura C. Trutoiu, Elizabeth J. Carter, Iain Matthews, Jessica K. Hodgins (2011). Modeling and Animating Eye Blinks. ACM Transactions on Applied Perception, May 2011 (the preprint prints Vol. 2, No. 3, Article 1).

- **Link:** https://la.disneyresearch.com/wp-content/uploads/Modeling-and-Animating-Eye-Blinks-Paper.pdf
- **Licence:** Publisher copyright (2011 ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Viewers rate blinks with a data-based fast-close slow-open curve as more natural than eased or linear ones; symmetric linear is worst.** model 4.57; asymmetric ease 4.28; symmetric ease 4.04; asymmetric linear 3.92; symmetric linear 3.73 (7-point scale). Who: 43 adults. How: computer characters, 30 fps.
- **Blinks of 7 to 9 frames at 30 fps look most natural; longer ones drop.** 7 frames 4.46; 9 frames 4.47; 11 frames 3.94; 13 frames 3.57. Who: 43 adults. How: 30 fps, so about 233, 300, 367, 433 ms.
- **Viewers prefer fully closed blinks, though half the actor's real blinks did not close.** as many as 50% not fully closed. Who: 32 adults (rating); 49 blinks of one male actor. How: 300 fps capture, 30 fps clips.
- **Adding lower-lid motion did not change how natural the blink looked.** both 4.45; vertical 4.41; horizontal 4.51; none 4.46; p = 0.31. Who: 20 adults. How: computer character.
- **Blinks with a fast close and slow open taken from real data looked most natural; symmetric linear blinks looked worst.** Naturalness, mean (SE): data model 4.57 (0.12); asymmetric ease 4.28 (0.11); symmetric ease 4.04 (0.12); asymmetric linear 3.92 (0.12); symmetric linear 3.73 (0.13); F(4, 39) = 11.52, p < 0.001. Who: 43 participants. How: CG character, 30 fps.
- **Blinks of 7 to 9 frames at 30 fps looked more natural than 11 or 13 frames.** 7 frames 4.46 (0.14); 9 frames 4.47 (0.11); 11 frames 3.94 (0.12); 13 frames 3.57 (0.13); F(3, 40) = 23.40, p < 0.001. Who: 43 participants. How: 30 fps, so 7 to 9 frames is about 233 to 300 ms (our conversion).
- **Adding lower eyelid motion to blinks did not change perceived naturalness.** Both 4.45 (0.83); vertical 4.41 (0.92); horizontal 4.51 (0.86); none 4.46 (0.89); F(3, 17) = 1.28, p = 0.31. Who: 20 participants. How: CG character.

## Keep in mind

- The paper labels the brackets SE, but they are 6 to 9 times the SEs in Table II, so they may be SD.

## Used in Aalma for

- `blink.curve`
- `blink.longest_that_looks_natural`
- `blink.share_not_fully_closed`
- `with_the_lip_model.one_blink_clock`
- `blink.lower_lid_needed`
