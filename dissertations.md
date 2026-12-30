---
layout: page
title: University Projects
---

Here is a demonstration of both my bachelor’s and master’s dissertations at university, showcasing marked skills in programming. These were done for my final grade in both my bachelor’s and my master’s degrees.

These were completed at Oxford Brookes University’s Headington Hill Campus.

## Bachelor’s dissertation

My bachelor’s dissertation was a simulation of a cat-and-mouse experiment using Cozmo robots to see how complex behaviours form from simple rules, and to test high-level robotic control systems in a maze that the robots must use visual recognition to navigate.

### Video demonstration

<iframe width="100%" style="aspect-ratio: 16 / 9;"
  src="https://www.youtube.com/embed/0hiUf8j0Gb0"
  title="Bachelor's project demonstration"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen></iframe>

[Watch on YouTube](https://youtu.be/0hiUf8j0Gb0)

### Findings

While the Cozmo robots could navigate the maze as required, there were unsucessful at reaching their end goals under the ruleset due to their rigid and random movements, making them incapable ofreaching their end goal. However what was learnt was error correction in the movements, allowing the robots to avoid collisions with the walls generally.

### Read the full dissertation

[Bachelor’s project dissertation (PDF)](Projects/Bachelors_dissertaiton.pdf)

### GitHub link

[Bachelor’s dissertation repository](https://github.com/AdamJ2009/Bachelors-Dissertation-Cozmo-Robotics)

## Master’s dissertation

My master’s dissertation involved benchmarking the skills of the ABB YuMi robot platform by having it perform an assembly task of the Cranfield pendulum, a standard benchmark of robotic assembly. This involved the robot having to learn the assembly using YOLO vision detection, and translate coordinates into a strict assembly pattern to see how the robot could assemble using a human-programmed ruleset and expected actions.

### Video demonstration

<iframe width="100%" style="aspect-ratio: 16 / 9;"
  src="https://www.youtube.com/embed/V6m8rfQuwsY"
  title="Master's project demonstration"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen></iframe>

[Watch on YouTube](https://youtu.be/V6m8rfQuwsY)

### Findings

The ABB robot was able to accuratley assemble with assistance the cranfield assembly at low speeds, and its internal accuuracy of its servo motors was verifed to real world postitions. However the program had limitations on its object detection due to how the camera was set up, and thus was unable to be 100% accurate in some positions. With camera fixes, the ABB robot could easily assemble the cranfield assembly at human equivelent speeds.

### Read the full dissertation

[Master’s project dissertation (PDF)](Projects/Masters_dissertation.pdf)

### GitHub link

[Master’s project repository](https://github.com/AdamJ2009/ABB-Cranfield-Assembly)