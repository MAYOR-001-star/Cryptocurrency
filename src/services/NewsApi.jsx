// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// const newsApiHeaders = {
//   "x-rapidapi-key": "591913b05fmsh69bd793a0ba6d91p17553ejsn895a36bb8fcf",
//   "x-rapidapi-host": "bing-news-search1.p.rapidapi.com",
//   "X-BingApis-SDK": "true",
// };

// const baseUrl = "https://bing-news-search1.p.rapidapi.com";

// const createRequest = (url) => ({ url, headers: newsApiHeaders });

// export const newsApi = createApi({
//   reducerPath: "newsApi",
//   baseQuery: fetchBaseQuery({ baseUrl }),
//   endpoints: (builder) => ({
//     getNews: builder.query({
//       query: ({ newsCategory, count }) =>
//         createRequest(
//           `/news/search?q=${newsCategory}&safeSearch=Off&textFormat=Raw&freshness=Day&count=${count}`
//         ),
//     }),
//   }),
// });

// export const { useGetNewsQuery } = newsApi;


import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const newsApiHeaders = {
  "x-rapidapi-key": "f0021db587msh781fb1cbef39856p11c183jsn45521d5d1c85",
  "x-rapidapi-host": "bing-news-search1.p.rapidapi.com",
  "x-bingapis-sdk": "true",
};

const baseUrl = "https://bing-news-search1.p.rapidapi.com";

const createRequest = (url) => ({ url, headers: newsApiHeaders });

export const newsApi = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getNews: builder.query({
      query: ({ newsCategory, count }) =>
        createRequest(
          `/news/search?q=${encodeURIComponent(
            newsCategory
          )}&safeSearch=Off&textFormat=Raw&freshness=Day&count=${count}`
        ),
    }),
  }),
});

export const { useGetNewsQuery } = newsApi;
