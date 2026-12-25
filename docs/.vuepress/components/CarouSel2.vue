<template>
  <div>
    <section class="pagination">
      <o-pagination
        :total="3"
        v-model="current"
        :per-page="1"
        :range-before="1"
        :range-after="1"
        position="centered"
        size="default"
        :simple="false"
        :rounded="false"
        @change="imgChanged"
      >
        <template #default="props">
          <!-- oruga >= 0.14.0: slot props click -> onClick, v-model is modelValue
               (v-model:current removed), prop order -> position -->
          <o-button
            :disabled="props.isCurrent"
            :class="['o-pagination__button', { 'o-pagination__button--current': props.isCurrent }]"
            @click="props.onClick"
          >
            {{ labels[props.number - 1] }}
          </o-button>
        </template>

        <!-- 
        <template #previous="props">
          <o-pagination-button
            :page="props.page"
          >
            Previous
          </o-pagination-button>
        </template>
        <template #next="props">
          <o-pagination-button :page="props.page">
            Next
          </o-pagination-button>
        </template>

        -->
      </o-pagination>
    </section>

    <section class="paged-content">
      <div v-if="current == 1">
        <div class="c-slide">
          <img class="c-image zoomable" src="/images/slide1.png" alt="I1" />
        </div>
        <p class="c-text">Text1</p>
      </div>

      <div v-if="current == 2">
        <div class="c-slide">
          <img class="c-image zoomable" src="/images/slide2.png" alt="I2" />
        </div>
        <p class="c-text">Text2</p>
      </div>

      <div v-if="current == 3">
        <div class="c-slide">
          <img class="c-image zoomable" src="/images/slide3.png" alt="I3" />
        </div>
        <p class="c-text">Text3</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { OPagination, OButton } from "@oruga-ui/oruga-next";
// import Oruga theme styling
// theme-oruga >= 0.10.0 changes to style.css
import '@oruga-ui/theme-oruga/style.css'

import { ref } from "vue";

// zoom dynmic images
// https://v2.vuepress.vuejs.org/reference/plugin/medium-zoom.html#usemediumzoom
import { nextTick } from "vue";
import { useMediumZoom } from "@vuepress/plugin-medium-zoom/client";

const zoom = useMediumZoom();
const current = ref(1);
const labels = ["Gates", "Code", "Data"];

const zrefresh = async () => {
  await nextTick();
  if (zoom) {
    zoom.refresh("img.zoomable");
  }
};

const imgChanged = () => {
  if (zoom) {
    setTimeout(zrefresh, 100);
  }
};
</script>

<style>
/* oruga >= 0.14.0 renames o-pag__* classes to o-pagination__* */
.o-pagination__button-previous svg,
.o-pagination__button-next svg {
  color: var(--c-brand);
}

/* even spacing and padding for the custom page buttons ("Gates", "Code", "Data") */
.pagination .o-pagination__item {
  display: inline-flex;
  align-items: center;
  margin: 0 0.3rem;
  list-style: none;
}

.pagination .o-pagination__list .o-button {
  align-items: center;
  padding: 0.3rem 0.8rem;
}

.pagination {
  margin-bottom: 0.5rem;
  border: 1px solid var(--c-border);
  border-radius: 0.25rem;
}

.c-slide {
  padding: 0; /* 9rem 4.5rem; */
  color: #ffffff;
  text-align: center;
}

.c-slide img {
  display: block;
  width: 100%;
  border: 1px solid var(--c-border);
  border-radius: 0.25rem;
}
</style>

<style>
/* notification needs global style ! */
.note {
  padding: 5px;
  margin-right: 2rem;
}
</style>
