---
date: '2026-12-01T12:00:00-04:00'
draft: true
title: 'A Telescope That Ships a Database: Big Data Lessons from the Vera C. Rubin Observatory'
summary: 'What I learned writing a research article on the Vera C. Rubin Observatory for my graduate big data course, from its batch and streaming pipelines to the database and Kubernetes platform behind it.'
cover:
    image: "camera.jpg"
    alt: "The LSST Camera, a 3.2-gigapixel camera, seen head-on in a clean room"
    caption: "LSSTCam, the largest digital camera ever built. Photo: J. Ramseyer Orrell/SLAC"
    relative: true
---

Last quarter I took **CECS 7412, Fundamentals of Big Data Analytics**, at the Polytechnic University of Puerto Rico, as part of my master's in computer science.

One of the big assignments was a research article. We had to pick an area, find at least three related papers connecting it to big data, and write a single synthesis of them in IEEE format, covering the themes they share instead of summarizing each paper separately.

The professor's example was big data in medicine, but I went with astronomy. This post is a more readable version of that article.

---

## How I picked the topic

I looked at a few options first: medicine, genomics, cloud and NoSQL topics, and astronomy in general (radio telescopes like the Square Kilometre Array, the Gaia star catalog, real-time alert streams, citizen science projects).

I eventually narrowed it down to the [**Vera C. Rubin Observatory**](https://rubinobservatory.org/) in Chile and its ten-year **Legacy Survey of Space and Time (LSST)**, for two reasons:

* **It covers the whole course.** The Vs, batch and stream processing, distributed databases, cloud and machine learning all show up in Rubin as real, documented components.
* **The timing worked out.** Rubin's first real data, Data Preview 1, was published in March 2026, so I could follow the system from the early design papers to actual observations.

My interest was piqued once I started reading and found the DevOps side in the papers too, with Kubernetes, Helm and GitOps running the platform behind the data.

I ended up with six open-access papers, a five-page article and a twelve-slide presentation. Each paper covers a different layer of the same system, so I organized this post the same way:

1. [Astronomy became a data problem](#1-astronomy-became-a-data-problem)
2. [A telescope designed around its data](#2-a-telescope-designed-around-its-data)
3. [Fifteen terabytes a night](#3-fifteen-terabytes-a-night)
4. [Serving petabytes](#4-serving-petabytes)
5. [Machine learning on the alert stream](#5-machine-learning-on-the-alert-stream)
6. [Data Preview 1](#6-data-preview-1)
7. [Mapping it to the course](#7-mapping-it-to-the-course)
8. [What I took away](#8-what-i-took-away)

---

## 1. Astronomy became a data problem

The first paper is Zhang and Zhao's [*Astronomy in the Big Data Era*](https://doi.org/10.5334/dsj-2015-011) (2015). They describe astronomy as moving from hypothesis-driven research to data-driven, and then to data-intensive.

Traditionally, you pointed a telescope at one object to test one idea. Modern surveys image large parts of the sky over and over, and the questions get asked of the archive later.

The data volumes grew quickly:

| Sky survey | Data volume |
| --- | --- |
| Palomar Digital Sky Survey | 3 TB |
| Sloan Digital Sky Survey (SDSS) | 40 TB |
| SkyMapper | 500 TB |
| Pan-STARRS | ~40 PB expected |
| LSST (Rubin) | ~200 PB expected (later estimates are larger) |
| Square Kilometre Array | ~4.6 EB expected |

The paper uses the same V vocabulary we used in class. **Volume** is the table above. **Variety** covers images, spectra, time series and simulations, in survey-specific formats with thousands of features per object. **Velocity** is the LSST producing roughly as much data as the whole SDSS each night. **Value** is the rare object or new result hidden somewhere in the archive.

The paper's recommendations also foreshadow what Rubin would be about and how it would pan out. The authors recommended moving algorithms to the data instead of transferring petabytes, evaluating new database technologies, and using MapReduce-style parallelism, and said cloud computing "may be a good solution." As the rest of this post shows, Rubin ended up doing most of that.

---

## 2. A telescope designed around its data

The [reference design paper](https://doi.org/10.3847/1538-4357/ab042c) (Ivezić et al., 2019) describes the observatory itself:

* An **8.4 m primary mirror** and a **9.6 square degree field of view**, so each exposure covers about 45 times the area of the full Moon.
* A **3.2-gigapixel camera**, the largest digital camera ever built, imaging in six optical bands.
* Pairs of **15-second exposures** taken all night, every night.

![The Rubin Observatory's 8.4 m primary/tertiary mirror at the summit](mirror.jpg)
*The 8.4 m primary/tertiary mirror, which has two mirror surfaces in one piece of glass. Photo: NSF-DOE Vera C. Rubin Observatory/NOIRLab/SLAC/AURA*

The survey covers about 18,000 square degrees of sky, imaging each spot roughly **800 times over ten years**. The authors describe the result as a high-definition color movie of the deep Universe.

Two parts of this paper are what make Rubin relevant to a big data course.

**One dataset for many projects.** The design came from four different science goals: dark energy and dark matter, an inventory of the Solar System, objects that change over time, and a map of the Milky Way. The paper concludes that the same data can serve all four, so the dataset is collected once and analyzed many times.

**The main product is a database.** Data processing is one of the twelve constraints the system was designed around, next to things like image quality. Changes in the sky have to be reported in under a minute. The abstract describes the final product as "a relational database of about 32 trillion observations of 40 billion objects," which is where the title of this post comes from.

---

## 3. Fifteen terabytes a night

The [Data Management paper](https://arxiv.org/abs/1512.07914) (Jurić et al., 2017) explains how raw images become usable data.

Rubin produces about **15 TB of raw images per night**. For comparison, ten years of imaging from the Sloan Digital Sky Survey adds up to about 16 TB, so Rubin produces roughly that much every night.

The system runs across four sites on three continents: the summit in Chile, a base station in La Serena, a central archive in Illinois, and a processing center in Lyon, France, connected by redundant 100-gigabit fiber. A later paper updates how image processing is split: 35% at SLAC in the US, 40% at CC-IN2P3 in France and 25% in the United Kingdom.

The data products are organized in three levels, which line up well with what we covered in class.

### Level 1: streaming

Within **60 seconds** of each exposure, the pipeline compares the new image with a reference image of the same area and sends out an **alert** for anything that appeared, moved or changed brightness. Orbits for newly found Solar System objects follow within 24 hours.

### Level 2: batch

Once a year, the **whole survey so far is reprocessed from scratch** with consistent calibration and published as a Data Release, with combined images and catalogs that don't change after release. Over eleven releases, the processed images add up to about **500 PB**, the catalog databases to more than **50 PB**, and the final catalog alone to about **15 PB**.

### Level 3: user processing

**10% of processing and storage** is set aside for science teams to run their own analyses at the archive, so they don't have to download the data.

Having a fast streaming path next to a batch path that periodically recomputes everything is a well-known big data pattern, often called the Lambda architecture. Rubin needs it for scientific reasons: alerts about exploding stars have to go out within seconds, while cosmology research needs the whole dataset calibrated consistently.

Another detail I liked: instead of storing one best-fit measurement per object, the pipelines keep up to about **200 likelihood samples** per object, so later analyses still have the uncertainty. That costs a lot more storage, and the team decided it was worth it.

---

## 4. Serving petabytes

The [next paper](https://doi.org/10.1051/epjconf/202429507040) (Mainetti et al., 2024) was written by the team running the French data facility, and it covers operations. This was the paper I liked most, because its DevOps side is what got me intrigued.

### Qserv

No existing database could handle a trillion-row astronomical catalog, so the project built its own. [**Qserv**](https://github.com/lsst/qserv) is an open-source, **shared-nothing, massively parallel SQL database**:

* A leader node splits each query across many worker nodes, similar to map-reduce.
* The sky is divided into equal-area regions, and each region is replicated across workers for availability.
* Large scans are shared between queries to reduce disk I/O.

Early prototypes were tested on a 150-node cluster with 55 billion rows and 30 TB of simulated data. In production, Qserv runs on **bare-metal Kubernetes** and is deployed with a custom Kubernetes operator. In a 2022 test, it loaded **22 million files (40 TB) in five hours**.

The final catalog should describe about 37 billion objects (20 billion galaxies and 17 billion stars) in about 15 PB.

### The Rubin Science Platform

Scientists work with the data through the [**Rubin Science Platform**](https://data.lsst.cloud/), which includes:

* a web portal with visualization tools,
* a **JupyterLab** environment with the LSST Science Pipelines already installed,
* standard Virtual Observatory interfaces for running queries from code.

Under the hood, it runs on the same tools I use at work: containers on **Kubernetes**, configured with **Helm**, deployed continuously with **GitOps**, behind single sign-on.

This is the 2015 advice about moving computation to the data, put into practice. Researchers don't download the survey; they log into the platform and run their code there.

---

## 5. Machine learning on the alert stream

The alert stream is where velocity and machine learning come in. [Förster et al. (2021)](https://doi.org/10.3847/1538-3881/abe9bc) describe [**ALeRCE**](https://alerce.science/), an **alert broker** led by a team in Chile and built to get ready for Rubin's alerts.

A broker sits between the survey telescopes and the astronomers. Telescopes send out streams of alerts, brokers collect, cross-match, classify and redistribute them, and other telescopes use the classified alerts to decide what to observe next. Speed matters here, because the first hours of a supernova can only be studied if a telescope is pointed at it within minutes.

The current survey, the [Zwicky Transient Facility](https://www.ztf.caltech.edu/), produces between 100 thousand and one million alerts per night. Rubin is expected to produce about **ten million alerts per night**, covering more than a billion objects.

ALeRCE runs two classifiers one after the other:

1. **Stamp classifier.** A convolutional neural network looks at the first small image of a new alert and makes a quick first guess: supernova, active galaxy, variable star, asteroid, or a false detection. Astronomers used to do this by eye.
2. **Light-curve classifier.** As more brightness measurements come in, a second model refines the guess using a hierarchy of 15 classes grouped into transient, periodic and stochastic objects.

The paper is open about the usual problems with applied ML: imbalanced classes, training data biased toward bright objects, choosing a class taxonomy that works for everyone, and moving models from development into production.

By the time it was published, ALeRCE had processed **97 million alerts** in real time, classified **19 million objects** from images and **850 thousand** from light curves, and reported **3,088 supernova candidates**, 361 of which were confirmed with spectroscopy.

What caught my eye was that the team uses agile methodology, with two-week sprints. They also version both their pipelines and their data products with semantic versioning, and intentionally support several brokers working side by side.

---

## 6. Data Preview 1

The last paper covers Rubin's first real data. [**Data Preview 1 (DP1)**](https://arxiv.org/abs/2603.23786) includes:

* **1,792** science-quality exposures over **48 nights** in late 2024,
* taken with a 144-megapixel commissioning camera that covers about 5% of the final camera's area,
* about **15 square degrees** in seven fields, in all six bands,
* **2.3 million** astrophysical objects and **431** Solar System objects, **93** of them newly discovered,
* about **3.5 TB** in total.

Compared to 500 PB, 3.5 TB is small. The point of DP1 is to test the whole chain before full operations: the summit, the pipelines, image differencing, validation, the release, and access through the Rubin Science Platform, which is the only way to get the data. It was released on a "shared-risk" basis so researchers could start building and debugging their analyses early.

The next steps are a preview from the full camera and then the yearly releases of the ten-year survey, about a thousand times larger.

---

## 7. Mapping it to the course

This table was the core of the article and the last slide of my presentation. It maps each course concept to the part of Rubin that implements it.

| Big data concept | How Rubin does it |
| --- | --- |
| Volume | 15 TB/night raw; ~500 PB processed images; 15 PB final catalog |
| Velocity | Alerts in under 60 seconds; ~10 million alerts/night |
| Variety | Images, catalogs, light curves, likelihood samples, simulations |
| Value | One dataset serving four science goals |
| Stream processing | Level 1 alerts and the broker ecosystem |
| Batch processing | Yearly Data Releases (Level 2) |
| Distributed database | Qserv, shared-nothing parallel SQL over sky partitions |
| Cloud computing | Kubernetes-based Rubin Science Platform |
| Machine learning | CNN stamp classifier and hierarchical light-curve classifier |
| Open data and governance | Virtual Observatory standards, staged public releases |

---

## 8. What I took away

**Batch and streaming can live in the same system.** Rubin runs both because its science needs both. Seeing the pattern justified by physics instead of business requirements helped it make sense to me.

**Where the data lives drives the design.** From the 2015 recommendation to move algorithms to the data, to user processing at the archive, to a science platform you use from a browser, Rubin keeps the data in place and brings the code to it.

**The tools are the ones industry uses.** Open-source pipelines, alert streams feeding brokers, a custom parallel database, Kubernetes, Helm, GitOps and agile teams. If you work on platforms, most of this stack will look familiar.

**So are a lot of the open problems.** The papers list what's still unsolved: training classifiers on biased, imbalanced labels, cross-matching several surveys in real time, and the cost of storing, reprocessing and managing access to hundreds of petabytes. Those aren't unique to astronomy.

If you have a similar assignment, I'd recommend picking one system whose papers build on each other. Six papers about the same project were much easier to combine than six papers on a broad topic would have been, and since all of them were open access, finding sources was never a problem.

---

## Sources

1. Y. Zhang and Y. Zhao, "Astronomy in the big data era," *Data Science Journal*, vol. 14, 2015. [doi:10.5334/dsj-2015-011](https://doi.org/10.5334/dsj-2015-011)
2. Ž. Ivezić et al., "LSST: From science drivers to reference design and anticipated data products," *The Astrophysical Journal*, vol. 873, 2019. [doi:10.3847/1538-4357/ab042c](https://doi.org/10.3847/1538-4357/ab042c)
3. M. Jurić et al., "The LSST data management system," *ADASS XXV*, ASP Conference Series, vol. 512, 2017. [arXiv:1512.07914](https://arxiv.org/abs/1512.07914)
4. G. Mainetti, F. Hernandez, F. Jammes and Q. Le Boulc'h, "Experience deploying an analysis facility for the Rubin Observatory's LSST data," *EPJ Web of Conferences*, vol. 295, 2024. [doi:10.1051/epjconf/202429507040](https://doi.org/10.1051/epjconf/202429507040)
5. F. Förster et al., "The Automatic Learning for the Rapid Classification of Events (ALeRCE) alert broker," *The Astronomical Journal*, vol. 161, 2021. [doi:10.3847/1538-3881/abe9bc](https://doi.org/10.3847/1538-3881/abe9bc)
6. NSF-DOE Vera C. Rubin Observatory Team, "The Vera C. Rubin Observatory Data Preview 1," *The Astrophysical Journal Supplement Series*, 2026. [arXiv:2603.23786](https://arxiv.org/abs/2603.23786)

*Photos used under CC BY 4.0. Camera: J. Ramseyer Orrell/SLAC. Mirror: NSF-DOE Vera C. Rubin Observatory/NOIRLab/SLAC/AURA.*
