---
layout: default
title: "ML systems that survive production"
description: "Nijin Jose builds reliable, responsible machine learning platforms across Azure, AWS and Kubernetes."
permalink: /
---

<section class="hero shell">
  <div class="hero-copy">
    <div class="availability"><span></span> Building production AI systems</div>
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
          {% for tag in project.tags limit: 4 %}{% include tag.html %}{% endfor %}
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
        <div class="timeline-logo"><img class="logo-on-dark" src="{{ '/assets/img/companies/markerstudy-group-on-dark.svg' | relative_url }}" width="135" height="30" loading="lazy" decoding="async" alt=""><img class="logo-on-light" src="{{ '/assets/img/companies/markerstudy-group.svg' | relative_url }}" width="135" height="30" loading="lazy" decoding="async" alt=""></div>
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
        <div class="timeline-logo"><img class="logo-on-dark" src="{{ '/assets/img/companies/capgemini-invent-on-dark.svg' | relative_url }}" width="136" height="21" loading="lazy" decoding="async" alt=""><img class="logo-on-light" src="{{ '/assets/img/companies/capgemini-invent.svg' | relative_url }}" width="136" height="21" loading="lazy" decoding="async" alt=""></div>
        <div class="timeline-copy">
          <p class="role-company">Capgemini Invent</p>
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
        <div class="timeline-logo"><img class="logo-on-dark" src="{{ '/assets/img/companies/ittstar-on-dark.png' | relative_url }}" width="68" height="45" loading="lazy" decoding="async" alt=""><img class="logo-on-light" src="{{ '/assets/img/companies/ittstar.png' | relative_url }}" width="68" height="45" loading="lazy" decoding="async" alt=""></div>
        <div class="timeline-copy">
          <p class="role-company">ITTStar Consulting</p>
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
        <div class="timeline-logo"><img class="logo-on-dark" src="{{ '/assets/img/companies/ethna-attributes-on-dark.png' | relative_url }}" width="92" height="38" loading="lazy" decoding="async" alt=""><img class="logo-on-light" src="{{ '/assets/img/companies/ethna-attributes.png' | relative_url }}" width="92" height="38" loading="lazy" decoding="async" alt=""></div>
        <div class="timeline-copy">
          <p class="role-company">Ethna Attributes</p>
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
    <p>A deliberately small set, chosen for the job each one does. Every tool links to its official docs.</p>
  </div>

  <div class="stack-grid">
    <article class="stack-group reveal">
      <div class="stack-group-head"><span>01</span><h3>Model</h3></div>
      <div class="logo-grid">
        <div class="tech-logo">
          <p class="tech-kind">Language</p>
          {% include tool.html name="Python" logo="python.svg" url="https://docs.python.org/3/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Deep learning</p>
          {% include tool.html name="PyTorch" logo="pytorch.svg" url="https://docs.pytorch.org/docs/stable/index.html" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Classical ML</p>
          {% include tool.html name="scikit-learn" logo="scikitlearn.svg" url="https://scikit-learn.org/stable/" dark="scikitlearn-on-dark.svg" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Tree-based ML</p>
          {% include tool.html name="XGBoost" logo="xgboost.png" url="https://xgboost.readthedocs.io/en/stable/" wordmark=true %}
          {% include tool.html name="LightGBM" logo="lightgbm.svg" url="https://lightgbm.readthedocs.io/en/stable/" %}
        </div>
      </div>
    </article>

    <article class="stack-group reveal">
      <div class="stack-group-head"><span>02</span><h3>Ship</h3></div>
      <div class="logo-grid">
        <div class="tech-logo">
          <p class="tech-kind">Containers</p>
          {% include tool.html name="Docker" logo="docker.svg" url="https://docs.docker.com/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Orchestration</p>
          {% include tool.html name="Kubernetes" logo="kubernetes.svg" url="https://kubernetes.io/docs/home/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Model tracking</p>
          {% include tool.html name="MLflow" logo="mlflow.svg" url="https://mlflow.org/docs/latest/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">CI / CD</p>
          {% include tool.html name="Azure DevOps" logo="azuredevops.svg" url="https://learn.microsoft.com/en-us/azure/devops/" %}
          {% include tool.html name="GitHub Actions" logo="githubactions.svg" url="https://docs.github.com/en/actions" %}
        </div>
      </div>
    </article>

    <article class="stack-group reveal">
      <div class="stack-group-head"><span>03</span><h3>Operate</h3></div>
      <div class="logo-grid">
        <div class="tech-logo">
          <p class="tech-kind">Lakehouse</p>
          {% include tool.html name="Databricks" logo="databricks.svg" url="https://docs.databricks.com/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Data warehouse</p>
          {% include tool.html name="Snowflake" logo="snowflake.svg" url="https://docs.snowflake.com/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Monitoring</p>
          {% include tool.html name="Grafana" logo="grafana.svg" url="https://grafana.com/docs/" %}
        </div>
        <div class="tech-logo">
          <p class="tech-kind">Cloud</p>
          {% include tool.html name="Azure" logo="microsoftazure.svg" url="https://learn.microsoft.com/en-us/azure/" %}
          {% include tool.html name="AWS" logo="amazonwebservices.svg" url="https://docs.aws.amazon.com/" dark="amazonwebservices-on-dark.svg" %}
        </div>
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
