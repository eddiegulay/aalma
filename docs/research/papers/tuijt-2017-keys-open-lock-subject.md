# Keys to an open lock: Subject specific biomechanical modelling of luxations of the human temporomandibular joint

Matthijs Tuijt (2017). Keys to an open lock: Subject specific biomechanical modelling of luxations of the human temporomandibular joint. PhD thesis, Universiteit van Amsterdam, ISBN 978-94-6233-542-4.

- **Link:** https://pure.uva.nl/ws/files/8739125/Tuijt_Thesis_complete.pdf
- **Licence:** Author copyright 2017; redistribution not permitted without consent. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Dynamic jaw models add an overall damping to the moving jaw, on top of the muscles.** 0.1 Ns/mm for translation; 1 Ns/degree for rotation (as printed). Who: model. How: Forward dynamic model, 1.0 s open and close.

## Keep in mind

- Computer model setting, not a measurement on people. Chapter IV prints 1.0 Ns/cm for translation (the same value) and 1.0 Ns/degree. Ns/degree is not a proper unit for rotational damping (a length is missing), so the rotation value can't be converted safely.

## Used in Aalma for

- `physics-spec: jaw.damping_model`
