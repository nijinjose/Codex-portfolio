---
layout: default
title: "ML systems that survive production"
description: "Nijin Jose builds reliable, responsible machine learning platforms across Azure, AWS and Kubernetes."
permalink: /
---

<section class="hero shell">
  <div class="hero-copy">
    <div class="availability"><span></span> London, UK · Building production AI systems</div>
    <p class="eyebrow">ML SYSTEMS / MLOPS / RESPONSIBLE AI</p>
    <h1>I build <span class="nowrap">machine learning</span> systems that <em>survive production.</em></h1>
    <p class="hero-lede">I’m Nijin Jose, a data scientist and MLOps engineer focused on the difficult part after a model works: making it scalable, observable, compliant and useful.</p>
    <div class="hero-actions">
      <a class="button button-primary" href="#work">Explore selected work <span class="icon icon-arrow-down" aria-hidden="true"></span></a>
      <a class="button button-secondary" href="{{ '/writing/' | relative_url }}">Read engineering notes <span class="icon icon-arrow-up-right" aria-hidden="true"></span></a>
    </div>
    <div class="hero-links" role="group" aria-label="Profile links">
      <a href="https://github.com/{{ site.github_username }}">GitHub</a>
      <a href="https://linkedin.com/in/{{ site.linkedin_username }}">LinkedIn</a>
      <a href="{{ site.scholar_url }}">Google Scholar</a>
      <a href="mailto:{{ site.email }}">Email</a>
    </div>
  </div>

  <div class="hero-visual" role="img" aria-label="A production machine-learning system from data to monitored decisions">
    <div class="system-frame">
      <div class="system-frame-head">
        <span><i></i>PRODUCTION LOOP</span>
        <small>4 STAGES</small>
      </div>
      <div class="system-map" aria-hidden="true">
        <div class="map-rail rail-one"></div>
        <div class="map-rail rail-two"></div>
        <div class="map-node node-data"><span>01</span><strong>DATA</strong><small>validated</small></div>
        <div class="map-node node-model"><span>02</span><strong>MODEL</strong><small>versioned</small></div>
        <div class="map-node node-serve"><span>03</span><strong>SERVE</strong><small>controlled</small></div>
        <div class="map-node node-observe"><span>04</span><strong>OBSERVE</strong><small>actionable</small></div>
        <div class="map-core"><span>ML</span><i></i><i></i><i></i></div>
      </div>
      <div class="system-readout">
        <div><span>LATENCY</span><strong>TRACKED</strong></div>
        <div><span>DRIFT</span><strong>MONITORED</strong></div>
        <div><span>RELEASE</span><strong>GATED</strong></div>
      </div>
    </div>
    <div class="signal-card signal-top"><span>ROLLBACK</span><strong>READY</strong></div>
    <div class="signal-card signal-bottom"><span>FEEDBACK</span><strong>CLOSED</strong></div>
  </div>
</section>

<section class="proof-strip" aria-label="Selected impact">
  <div class="shell proof-grid">
    <div><strong>£120K</strong><span>annual revenue impact</span></div>
    <div><strong>40%</strong><span>analytics adoption lift</span></div>
    <div><strong>82%</strong><span>vision detection accuracy</span></div>
    <div><strong>AWS + Azure</strong><span>production cloud delivery</span></div>
  </div>
</section>

<section class="section shell" id="work">
  <div class="section-heading">
    <div>
      <p class="eyebrow">01 / Selected work</p>
      <h2>Systems with a job to do.</h2>
    </div>
    <p>Small enough to understand. Real enough to learn from. Every project is framed around the operational problem, not a demo screenshot.</p>
  </div>

  <div class="project-grid">
    {% assign featured_projects = site.projects | sort: 'importance' %}
    {% for project in featured_projects %}
      <article class="project-card reveal">
        <div class="project-card-top">
          <span class="project-number">0{{ forloop.index }}</span>
          <span class="project-state" data-state="{{ project.status | default: 'shipped' }}"><i></i>{{ project.status | default: 'shipped' }}</span>
        </div>
        <div class="project-icon" aria-hidden="true">
          <span class="icon icon-{{ project.icon | default: 'system' }}"></span>
        </div>
        <p class="project-type">{{ project.category | default: 'Applied AI' }} · {{ project.date | date: '%Y' }}</p>
        <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
        <p>{{ project.description }}</p>
        <div class="tag-list">
          {% for tag in project.tags limit: 4 %}<span>{{ tag }}</span>{% endfor %}
        </div>
        <span class="card-link" aria-hidden="true">Read case study <span class="icon icon-arrow-up-right" aria-hidden="true"></span></span>
      </article>
    {% endfor %}
  </div>

  <div class="section-action"><a class="text-link" href="{{ '/projects/' | relative_url }}">View all project details <span class="icon icon-arrow-right" aria-hidden="true"></span></a></div>
</section>

<section class="section section-lined" id="experience">
  <div class="shell">
    <div class="section-heading">
      <div>
        <p class="eyebrow">02 / Experience</p>
        <h2>A chronology of shipped systems.</h2>
      </div>
      <p>Dates, context and evidence—without turning a résumé into a wall of badges.</p>
    </div>

    <div class="timeline">
      <article class="timeline-item reveal">
        <div class="timeline-date">2023 — NOW</div>
        <div class="timeline-logo brand-monogram brand-wide" aria-hidden="true">MSG</div>
        <div class="timeline-copy">
          <p class="role-company">Markerstudy Group · London</p>
          <h3>Senior Data Science & MLOps Analyst</h3>
          <p>Leading risk-prediction and platform work across modelling, validation and full-stack MLOps.</p>
          <ul>
            <li>Re-engineered a gradient-boost risk model, unlocking £120K in annual revenue impact and improved pricing accuracy.</li>
            <li>Built a hardened Azure DevOps delivery path with load testing and licence scanning around AKS deployments.</li>
            <li>Authored the team’s MLOps maturity assessment and now lead a cloud-native Azure platform redesign.</li>
          </ul>
        </div>
      </article>

      <article class="timeline-item reveal">
        <div class="timeline-date">2022 — 2023</div>
        <div class="timeline-logo brand-monogram brand-wide" aria-hidden="true">CAP</div>
        <div class="timeline-copy">
          <p class="role-company">Capgemini Invent · Bangalore</p>
          <h3>Associate Consultant — Data Science & MLOps</h3>
          <p>Delivered ML systems in enterprise environments where maintainability, adoption and governance mattered as much as model quality.</p>
          <ul>
            <li>Developed a Michelin inspection module that halved manual review time.</li>
            <li>Introduced Evidently-based drift monitoring and co-authored an enterprise build-versus-buy MLOps playbook.</li>
            <li>Contributed to tooling that measures the carbon footprint of ML pipelines.</li>
          </ul>
        </div>
      </article>

      <article class="timeline-item reveal">
        <div class="timeline-date">2021 — 2022</div>
        <div class="timeline-logo brand-monogram">IT</div>
        <div class="timeline-copy">
          <p class="role-company">ITTStar Consulting · Bangalore</p>
          <h3>Associate Data Scientist</h3>
          <p>Worked across healthcare data, computer vision and business intelligence on AWS.</p>
          <ul>
            <li>Built HealthLake-based predictive models for insurance cost estimation.</li>
            <li>Delivered a Rekognition vision workflow with 82% detection accuracy.</li>
            <li>Raised analytics engagement by 40% through QuickSight and Glue dashboards.</li>
          </ul>
        </div>
      </article>

      <article class="timeline-item reveal">
        <div class="timeline-date">2019 — 2020</div>
        <div class="timeline-logo brand-monogram">EA</div>
        <div class="timeline-copy">
          <p class="role-company">Ethna Attributes · Chennai</p>
          <h3>Engineering Intern</h3>
          <p>Developed machine-learning approaches for predictive maintenance and tool-wear analysis, leading to published conference research.</p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section shell" id="stack">
  <div class="section-heading">
    <div>
      <p class="eyebrow">03 / Working stack</p>
      <h2>Tools are choices, not identity.</h2>
    </div>
    <p>A deliberately small set of technologies for modelling, delivery, observability and governance.</p>
  </div>

  <div class="stack-grid">
    <article class="stack-group reveal">
      <div class="stack-group-head"><span>01</span><h3>Model</h3></div>
      <div class="logo-grid">
        <div class="tech-logo"><img src="{{ '/assets/img/tech/python.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>Python</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/pytorch.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>PyTorch</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/scikitlearn.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>scikit-learn</span></div>
        <div class="tech-logo"><span class="tech-mark" aria-hidden="true">XGB</span><span>XGBoost</span></div>
      </div>
    </article>

    <article class="stack-group reveal">
      <div class="stack-group-head"><span>02</span><h3>Ship</h3></div>
      <div class="logo-grid">
        <div class="tech-logo"><img src="{{ '/assets/img/tech/docker.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>Docker</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/kubernetes.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>Kubernetes</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/githubactions.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>CI / CD</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/mlflow.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>MLflow</span></div>
      </div>
    </article>

    <article class="stack-group reveal">
      <div class="stack-group-head"><span>03</span><h3>Operate</h3></div>
      <div class="logo-grid">
        <div class="tech-logo"><img src="{{ '/assets/img/tech/microsoftazure.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>Azure</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/amazonwebservices.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>AWS</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/databricks.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>Databricks</span></div>
        <div class="tech-logo"><img src="{{ '/assets/img/tech/grafana.svg' | relative_url }}" width="24" height="24" loading="lazy" decoding="async" alt=""><span>Observe</span></div>
      </div>
    </article>
  </div>
</section>

<section class="section writing-section" id="writing">
  <div class="shell">
    <div class="section-heading">
      <div>
        <p class="eyebrow">04 / Field notes</p>
        <h2>Writing to make the work legible.</h2>
      </div>
      <p>Practical notes about production ML, platform decisions and what changes when models meet real organisations.</p>
    </div>

    <div class="writing-list">
      {% for post in site.posts limit: 3 %}
        <a class="writing-row reveal" href="{{ post.url | relative_url }}">
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%d.%m.%Y' }}</time>
          <div><h3>{{ post.title }}</h3><p>{{ post.description }}</p></div>
          <span>{{ post.content | number_of_words | divided_by: 200 | plus: 1 }} min <span class="icon icon-arrow-up-right" aria-hidden="true"></span></span>
        </a>
      {% endfor %}
    </div>
    <div class="section-action"><a class="text-link" href="{{ '/writing/' | relative_url }}">Browse all notes <span class="icon icon-arrow-right" aria-hidden="true"></span></a></div>
  </div>
</section>

<section class="section shell" id="about">
  <div class="about-grid">
    <div>
      <p class="eyebrow">05 / About</p>
      <h2>From mechanical systems to <span class="nowrap">machine-learning</span> systems.</h2>
    </div>
    <div class="about-copy">
      <p class="about-lede">My engineering background taught me to care about tolerances, failure modes and what happens outside the lab. I bring the same instinct to ML.</p>
      <p>I work across modelling and infrastructure: from validation and Responsible AI to containerised serving, automated retraining and production monitoring. The goal is not a clever pipeline. It is a system a team can understand, operate and trust.</p>
      <div class="principle-grid">
        <div><span>01</span><strong>Evidence over theatre</strong><p>Show outcomes, constraints and trade-offs.</p></div>
        <div><span>02</span><strong>Own the lifecycle</strong><p>Training is one stage in a much larger loop.</p></div>
        <div><span>03</span><strong>Design for trust</strong><p>Reliability and governance are product features.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section research-section">
  <div class="shell">
    <div class="section-heading compact-heading">
      <div><p class="eyebrow">06 / Research & speaking</p><h2>Earlier signals.</h2></div>
    </div>
    <div class="research-grid">
      <article><span>JOURNAL · 2020</span><h3>Free vibration analysis of an aluminium honeycomb sandwich panel filled with CFRP tubes</h3><p>Australian Journal of Mechanical Engineering · numerical study.</p></article>
      <article><span>CONFERENCE · 2020</span><h3>Machine-learning classification for tool-wear modelling</h3><p>A comparative predictive-maintenance study presented at IConACES.</p></article>
      <article><span>TECHNICAL TALK</span><h3>AWS HealthLake webinar</h3><p>Technical speaker on healthcare data analytics and applied machine learning.</p></article>
    </div>
  </div>
</section>

<section class="contact-section shell" id="contact">
  <p class="eyebrow">OPEN CHANNEL</p>
  <h2>Have a difficult ML system to make real?</h2>
  <p>I’m always interested in production AI, MLOps platforms, Responsible AI and thoughtful engineering collaborations.</p>
  <a class="button button-primary" href="mailto:{{ site.email }}">Start a conversation <span class="icon icon-arrow-up-right" aria-hidden="true"></span></a>
  <small>{{ site.email }}</small>
</section>
