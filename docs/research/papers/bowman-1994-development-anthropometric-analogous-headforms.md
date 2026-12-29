# Development of Anthropometric Analogous Headforms

Bruce M. Bowman (1994). Development of Anthropometric Analogous Headforms. University of Michigan Transportation Research Institute report UMTRI-94-31, October 17, 1994.

- **Link:** https://deepblue.lib.umich.edu/bitstream/handle/2027.42/1083/86554.0001.001.pdf
- **Licence:** Not stated (distribution statement: UNRESTRICTED). Citation and link only.
- **Read:** Only the parts that cite the original study were used; the numbers belong to that study.

## What was measured, and on whom

- **In 31 living men a head weighs about 4.4 kg; turning (yaw) inertia is the smallest of the three axes and nodding (pitch) inertia the largest.** mass 4.369 kg; Ixx (tilt) 204.1, Iyy (nod) 232.9, Izz (turn) 150.8 kg-cm2. Who: 31 living men (McConville et al. 1980), as tabulated by Bowman. How: Volume based estimates on living people.
- **Living women's heads are lighter and have lower inertia about every axis.** mass 3.894 kg; Ixx 160.2, Iyy 189.9, Izz 140.4 kg-cm2. Who: 46 living women (Young et al. 1983), as tabulated by Bowman. How: Volume based estimates on living people.
- **The head's centre of mass sits forward of and above the joint it nods on (the occipital condyles).** 1.94 cm forward and 5.7 cm upward from the occipital condyles. Who: living males (Robbins 1983a); n not given in the row, 25 in another table. How: Anthropometry.

## Keep in mind

- 31 living males. Mass was not weighed: worked out from volume (4369 ml) at an assumed specific gravity of 1.0. Moments are principal moments about the head centre of mass, with the principal X axis turned 36.05 deg up from the anatomical X axis, so they are not exactly tilt, nod and turn about the neck. In SI 0.0204, 0.0233, 0.0151 kg m2.
- 46 living women; mass from volume at assumed density; principal axes, X axis turned 42.18 deg up; the report says Young's values came from a regression model.
- Living male subjects, mid-sized man only; axes are the head's own Frankfort axes.

## Used in Aalma for

- `physics-spec: head.mass`
- `physics-spec: head.inertia_about_own_centre`
- `physics-spec: head.inertia_about_skull_joint`
- `physics-spec: head.centre_of_mass`
