import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const todoApi = createApi({
  reducerPath: 'todoApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com/',
  }),

  tagTypes: ['Todos'],

  endpoints: (builder) => ({

    getTodos: builder.query({
      query: () => 'todos?_limit=20',
      providesTags: ['Todos'],
    }),

    addTodo: builder.mutation({
      query: (todo) => ({
        url: 'todos',
        method: 'POST',
        body: todo,
      }),

      async onQueryStarted(todo, { dispatch, queryFulfilled }) {

        const patchResult = dispatch(
          todoApi.util.updateQueryData(
            'getTodos',
            undefined,
            (draft) => {

              if (!draft) return;

              draft.unshift({
                id: Date.now(),
                ...todo,
              });

            }
          )
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),



    updateTodo: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `todos/${id}`,
        method: 'PUT',
        body: rest,
      }),

      async onQueryStarted(updatedTodo, { dispatch, queryFulfilled }) {

        const patchResult = dispatch(
          todoApi.util.updateQueryData(
            'getTodos',
            undefined,
            (draft) => {

              if (!draft) return;

              const todo = draft.find(t => t.id === updatedTodo.id);

              if (todo) {
                Object.assign(todo, updatedTodo);
              }

            }
          )
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),




   deleteTodo: builder.mutation({
     query: (id) => ({
       url: `todos/${id}`,
       method: 'DELETE',
     }),

     async onQueryStarted(id, { dispatch, queryFulfilled }) {

       const patchResult = dispatch(
         todoApi.util.updateQueryData(
           'getTodos',
           undefined,
           (draft) => {

             const index = draft.findIndex(t => t.id === id);
             if (index !== -1) {
               draft.splice(index, 1);
             }

           }
         )
       );

       try {
         await queryFulfilled;
       } catch {
         patchResult.undo();
       }
     },
   }),


  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todoApi;
