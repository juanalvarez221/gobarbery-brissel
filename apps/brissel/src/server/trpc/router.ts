import { router } from './trpc';
import { metalsRouter } from './routers/metals';
import { ordersRouter } from './routers/orders';
import { productsRouter } from './routers/products';
import { quoterRouter } from './routers/quoter';

export const appRouter = router({
  products: productsRouter,
  orders: ordersRouter,
  quoter: quoterRouter,
  metals: metalsRouter,
});

export type AppRouter = typeof appRouter;
