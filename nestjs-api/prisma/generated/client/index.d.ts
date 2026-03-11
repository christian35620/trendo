
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model OAuthAccount
 * 
 */
export type OAuthAccount = $Result.DefaultSelection<Prisma.$OAuthAccountPayload>
/**
 * Model YoutubeChannel
 * 
 */
export type YoutubeChannel = $Result.DefaultSelection<Prisma.$YoutubeChannelPayload>
/**
 * Model YoutubeChannelSubscription
 * 
 */
export type YoutubeChannelSubscription = $Result.DefaultSelection<Prisma.$YoutubeChannelSubscriptionPayload>
/**
 * Model YoutubeVideo
 * 
 */
export type YoutubeVideo = $Result.DefaultSelection<Prisma.$YoutubeVideoPayload>
/**
 * Model WebhookEvent
 * 
 */
export type WebhookEvent = $Result.DefaultSelection<Prisma.$WebhookEventPayload>
/**
 * Model JobExecution
 * 
 */
export type JobExecution = $Result.DefaultSelection<Prisma.$JobExecutionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  USER: 'USER',
  ADMIN: 'ADMIN'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const OAuthProvider: {
  GOOGLE: 'GOOGLE'
};

export type OAuthProvider = (typeof OAuthProvider)[keyof typeof OAuthProvider]


export const SubscriptionStatus: {
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  CANCELED: 'CANCELED'
};

export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus]


export const VideoAnalysisStatus: {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type VideoAnalysisStatus = (typeof VideoAnalysisStatus)[keyof typeof VideoAnalysisStatus]


export const ProcessingLifecycleStatus: {
  QUEUED: 'QUEUED',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type ProcessingLifecycleStatus = (typeof ProcessingLifecycleStatus)[keyof typeof ProcessingLifecycleStatus]


export const WebhookProcessingStatus: {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  PROCESSED: 'PROCESSED',
  FAILED: 'FAILED'
};

export type WebhookProcessingStatus = (typeof WebhookProcessingStatus)[keyof typeof WebhookProcessingStatus]


export const JobType: {
  CHANNEL_SYNC: 'CHANNEL_SYNC',
  VIDEO_INGEST: 'VIDEO_INGEST',
  VIDEO_ANALYSIS: 'VIDEO_ANALYSIS'
};

export type JobType = (typeof JobType)[keyof typeof JobType]


export const JobExecutionStatus: {
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED'
};

export type JobExecutionStatus = (typeof JobExecutionStatus)[keyof typeof JobExecutionStatus]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type OAuthProvider = $Enums.OAuthProvider

export const OAuthProvider: typeof $Enums.OAuthProvider

export type SubscriptionStatus = $Enums.SubscriptionStatus

export const SubscriptionStatus: typeof $Enums.SubscriptionStatus

export type VideoAnalysisStatus = $Enums.VideoAnalysisStatus

export const VideoAnalysisStatus: typeof $Enums.VideoAnalysisStatus

export type ProcessingLifecycleStatus = $Enums.ProcessingLifecycleStatus

export const ProcessingLifecycleStatus: typeof $Enums.ProcessingLifecycleStatus

export type WebhookProcessingStatus = $Enums.WebhookProcessingStatus

export const WebhookProcessingStatus: typeof $Enums.WebhookProcessingStatus

export type JobType = $Enums.JobType

export const JobType: typeof $Enums.JobType

export type JobExecutionStatus = $Enums.JobExecutionStatus

export const JobExecutionStatus: typeof $Enums.JobExecutionStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.oAuthAccount`: Exposes CRUD operations for the **OAuthAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OAuthAccounts
    * const oAuthAccounts = await prisma.oAuthAccount.findMany()
    * ```
    */
  get oAuthAccount(): Prisma.OAuthAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.youtubeChannel`: Exposes CRUD operations for the **YoutubeChannel** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more YoutubeChannels
    * const youtubeChannels = await prisma.youtubeChannel.findMany()
    * ```
    */
  get youtubeChannel(): Prisma.YoutubeChannelDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.youtubeChannelSubscription`: Exposes CRUD operations for the **YoutubeChannelSubscription** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more YoutubeChannelSubscriptions
    * const youtubeChannelSubscriptions = await prisma.youtubeChannelSubscription.findMany()
    * ```
    */
  get youtubeChannelSubscription(): Prisma.YoutubeChannelSubscriptionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.youtubeVideo`: Exposes CRUD operations for the **YoutubeVideo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more YoutubeVideos
    * const youtubeVideos = await prisma.youtubeVideo.findMany()
    * ```
    */
  get youtubeVideo(): Prisma.YoutubeVideoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.webhookEvent`: Exposes CRUD operations for the **WebhookEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WebhookEvents
    * const webhookEvents = await prisma.webhookEvent.findMany()
    * ```
    */
  get webhookEvent(): Prisma.WebhookEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jobExecution`: Exposes CRUD operations for the **JobExecution** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more JobExecutions
    * const jobExecutions = await prisma.jobExecution.findMany()
    * ```
    */
  get jobExecution(): Prisma.JobExecutionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.4.2
   * Query Engine version: 94a226be1cf2967af2541cca5529f0f7ba866919
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    OAuthAccount: 'OAuthAccount',
    YoutubeChannel: 'YoutubeChannel',
    YoutubeChannelSubscription: 'YoutubeChannelSubscription',
    YoutubeVideo: 'YoutubeVideo',
    WebhookEvent: 'WebhookEvent',
    JobExecution: 'JobExecution'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "oAuthAccount" | "youtubeChannel" | "youtubeChannelSubscription" | "youtubeVideo" | "webhookEvent" | "jobExecution"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      OAuthAccount: {
        payload: Prisma.$OAuthAccountPayload<ExtArgs>
        fields: Prisma.OAuthAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OAuthAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OAuthAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>
          }
          findFirst: {
            args: Prisma.OAuthAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OAuthAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>
          }
          findMany: {
            args: Prisma.OAuthAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>[]
          }
          create: {
            args: Prisma.OAuthAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>
          }
          createMany: {
            args: Prisma.OAuthAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OAuthAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>[]
          }
          delete: {
            args: Prisma.OAuthAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>
          }
          update: {
            args: Prisma.OAuthAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>
          }
          deleteMany: {
            args: Prisma.OAuthAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OAuthAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OAuthAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>[]
          }
          upsert: {
            args: Prisma.OAuthAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OAuthAccountPayload>
          }
          aggregate: {
            args: Prisma.OAuthAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOAuthAccount>
          }
          groupBy: {
            args: Prisma.OAuthAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<OAuthAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.OAuthAccountCountArgs<ExtArgs>
            result: $Utils.Optional<OAuthAccountCountAggregateOutputType> | number
          }
        }
      }
      YoutubeChannel: {
        payload: Prisma.$YoutubeChannelPayload<ExtArgs>
        fields: Prisma.YoutubeChannelFieldRefs
        operations: {
          findUnique: {
            args: Prisma.YoutubeChannelFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.YoutubeChannelFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>
          }
          findFirst: {
            args: Prisma.YoutubeChannelFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.YoutubeChannelFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>
          }
          findMany: {
            args: Prisma.YoutubeChannelFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>[]
          }
          create: {
            args: Prisma.YoutubeChannelCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>
          }
          createMany: {
            args: Prisma.YoutubeChannelCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.YoutubeChannelCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>[]
          }
          delete: {
            args: Prisma.YoutubeChannelDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>
          }
          update: {
            args: Prisma.YoutubeChannelUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>
          }
          deleteMany: {
            args: Prisma.YoutubeChannelDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.YoutubeChannelUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.YoutubeChannelUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>[]
          }
          upsert: {
            args: Prisma.YoutubeChannelUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelPayload>
          }
          aggregate: {
            args: Prisma.YoutubeChannelAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateYoutubeChannel>
          }
          groupBy: {
            args: Prisma.YoutubeChannelGroupByArgs<ExtArgs>
            result: $Utils.Optional<YoutubeChannelGroupByOutputType>[]
          }
          count: {
            args: Prisma.YoutubeChannelCountArgs<ExtArgs>
            result: $Utils.Optional<YoutubeChannelCountAggregateOutputType> | number
          }
        }
      }
      YoutubeChannelSubscription: {
        payload: Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>
        fields: Prisma.YoutubeChannelSubscriptionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.YoutubeChannelSubscriptionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.YoutubeChannelSubscriptionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>
          }
          findFirst: {
            args: Prisma.YoutubeChannelSubscriptionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.YoutubeChannelSubscriptionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>
          }
          findMany: {
            args: Prisma.YoutubeChannelSubscriptionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>[]
          }
          create: {
            args: Prisma.YoutubeChannelSubscriptionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>
          }
          createMany: {
            args: Prisma.YoutubeChannelSubscriptionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.YoutubeChannelSubscriptionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>[]
          }
          delete: {
            args: Prisma.YoutubeChannelSubscriptionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>
          }
          update: {
            args: Prisma.YoutubeChannelSubscriptionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>
          }
          deleteMany: {
            args: Prisma.YoutubeChannelSubscriptionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.YoutubeChannelSubscriptionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.YoutubeChannelSubscriptionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>[]
          }
          upsert: {
            args: Prisma.YoutubeChannelSubscriptionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeChannelSubscriptionPayload>
          }
          aggregate: {
            args: Prisma.YoutubeChannelSubscriptionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateYoutubeChannelSubscription>
          }
          groupBy: {
            args: Prisma.YoutubeChannelSubscriptionGroupByArgs<ExtArgs>
            result: $Utils.Optional<YoutubeChannelSubscriptionGroupByOutputType>[]
          }
          count: {
            args: Prisma.YoutubeChannelSubscriptionCountArgs<ExtArgs>
            result: $Utils.Optional<YoutubeChannelSubscriptionCountAggregateOutputType> | number
          }
        }
      }
      YoutubeVideo: {
        payload: Prisma.$YoutubeVideoPayload<ExtArgs>
        fields: Prisma.YoutubeVideoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.YoutubeVideoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.YoutubeVideoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>
          }
          findFirst: {
            args: Prisma.YoutubeVideoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.YoutubeVideoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>
          }
          findMany: {
            args: Prisma.YoutubeVideoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>[]
          }
          create: {
            args: Prisma.YoutubeVideoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>
          }
          createMany: {
            args: Prisma.YoutubeVideoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.YoutubeVideoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>[]
          }
          delete: {
            args: Prisma.YoutubeVideoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>
          }
          update: {
            args: Prisma.YoutubeVideoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>
          }
          deleteMany: {
            args: Prisma.YoutubeVideoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.YoutubeVideoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.YoutubeVideoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>[]
          }
          upsert: {
            args: Prisma.YoutubeVideoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$YoutubeVideoPayload>
          }
          aggregate: {
            args: Prisma.YoutubeVideoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateYoutubeVideo>
          }
          groupBy: {
            args: Prisma.YoutubeVideoGroupByArgs<ExtArgs>
            result: $Utils.Optional<YoutubeVideoGroupByOutputType>[]
          }
          count: {
            args: Prisma.YoutubeVideoCountArgs<ExtArgs>
            result: $Utils.Optional<YoutubeVideoCountAggregateOutputType> | number
          }
        }
      }
      WebhookEvent: {
        payload: Prisma.$WebhookEventPayload<ExtArgs>
        fields: Prisma.WebhookEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WebhookEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WebhookEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          findFirst: {
            args: Prisma.WebhookEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WebhookEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          findMany: {
            args: Prisma.WebhookEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          create: {
            args: Prisma.WebhookEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          createMany: {
            args: Prisma.WebhookEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WebhookEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          delete: {
            args: Prisma.WebhookEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          update: {
            args: Prisma.WebhookEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          deleteMany: {
            args: Prisma.WebhookEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WebhookEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WebhookEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          upsert: {
            args: Prisma.WebhookEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          aggregate: {
            args: Prisma.WebhookEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWebhookEvent>
          }
          groupBy: {
            args: Prisma.WebhookEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<WebhookEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.WebhookEventCountArgs<ExtArgs>
            result: $Utils.Optional<WebhookEventCountAggregateOutputType> | number
          }
        }
      }
      JobExecution: {
        payload: Prisma.$JobExecutionPayload<ExtArgs>
        fields: Prisma.JobExecutionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JobExecutionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JobExecutionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>
          }
          findFirst: {
            args: Prisma.JobExecutionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JobExecutionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>
          }
          findMany: {
            args: Prisma.JobExecutionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>[]
          }
          create: {
            args: Prisma.JobExecutionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>
          }
          createMany: {
            args: Prisma.JobExecutionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JobExecutionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>[]
          }
          delete: {
            args: Prisma.JobExecutionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>
          }
          update: {
            args: Prisma.JobExecutionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>
          }
          deleteMany: {
            args: Prisma.JobExecutionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JobExecutionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JobExecutionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>[]
          }
          upsert: {
            args: Prisma.JobExecutionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobExecutionPayload>
          }
          aggregate: {
            args: Prisma.JobExecutionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJobExecution>
          }
          groupBy: {
            args: Prisma.JobExecutionGroupByArgs<ExtArgs>
            result: $Utils.Optional<JobExecutionGroupByOutputType>[]
          }
          count: {
            args: Prisma.JobExecutionCountArgs<ExtArgs>
            result: $Utils.Optional<JobExecutionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    oAuthAccount?: OAuthAccountOmit
    youtubeChannel?: YoutubeChannelOmit
    youtubeChannelSubscription?: YoutubeChannelSubscriptionOmit
    youtubeVideo?: YoutubeVideoOmit
    webhookEvent?: WebhookEventOmit
    jobExecution?: JobExecutionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    oauthAccounts: number
    subscriptions: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oauthAccounts?: boolean | UserCountOutputTypeCountOauthAccountsArgs
    subscriptions?: boolean | UserCountOutputTypeCountSubscriptionsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountOauthAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OAuthAccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YoutubeChannelSubscriptionWhereInput
  }


  /**
   * Count Type YoutubeChannelCountOutputType
   */

  export type YoutubeChannelCountOutputType = {
    subscriptions: number
    videos: number
  }

  export type YoutubeChannelCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | YoutubeChannelCountOutputTypeCountSubscriptionsArgs
    videos?: boolean | YoutubeChannelCountOutputTypeCountVideosArgs
  }

  // Custom InputTypes
  /**
   * YoutubeChannelCountOutputType without action
   */
  export type YoutubeChannelCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelCountOutputType
     */
    select?: YoutubeChannelCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * YoutubeChannelCountOutputType without action
   */
  export type YoutubeChannelCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YoutubeChannelSubscriptionWhereInput
  }

  /**
   * YoutubeChannelCountOutputType without action
   */
  export type YoutubeChannelCountOutputTypeCountVideosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YoutubeVideoWhereInput
  }


  /**
   * Count Type YoutubeVideoCountOutputType
   */

  export type YoutubeVideoCountOutputType = {
    jobExecutions: number
  }

  export type YoutubeVideoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    jobExecutions?: boolean | YoutubeVideoCountOutputTypeCountJobExecutionsArgs
  }

  // Custom InputTypes
  /**
   * YoutubeVideoCountOutputType without action
   */
  export type YoutubeVideoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideoCountOutputType
     */
    select?: YoutubeVideoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * YoutubeVideoCountOutputType without action
   */
  export type YoutubeVideoCountOutputTypeCountJobExecutionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobExecutionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    avatarUrl: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    avatarUrl: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    name: number
    avatarUrl: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    name?: true
    avatarUrl?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    name?: true
    avatarUrl?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    name?: true
    avatarUrl?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    name: string
    avatarUrl: string | null
    role: $Enums.UserRole
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    oauthAccounts?: boolean | User$oauthAccountsArgs<ExtArgs>
    subscriptions?: boolean | User$subscriptionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    name?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "name" | "avatarUrl" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oauthAccounts?: boolean | User$oauthAccountsArgs<ExtArgs>
    subscriptions?: boolean | User$subscriptionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      oauthAccounts: Prisma.$OAuthAccountPayload<ExtArgs>[]
      subscriptions: Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      name: string
      avatarUrl: string | null
      role: $Enums.UserRole
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    oauthAccounts<T extends User$oauthAccountsArgs<ExtArgs> = {}>(args?: Subset<T, User$oauthAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    subscriptions<T extends User$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, User$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.oauthAccounts
   */
  export type User$oauthAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    where?: OAuthAccountWhereInput
    orderBy?: OAuthAccountOrderByWithRelationInput | OAuthAccountOrderByWithRelationInput[]
    cursor?: OAuthAccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OAuthAccountScalarFieldEnum | OAuthAccountScalarFieldEnum[]
  }

  /**
   * User.subscriptions
   */
  export type User$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    where?: YoutubeChannelSubscriptionWhereInput
    orderBy?: YoutubeChannelSubscriptionOrderByWithRelationInput | YoutubeChannelSubscriptionOrderByWithRelationInput[]
    cursor?: YoutubeChannelSubscriptionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: YoutubeChannelSubscriptionScalarFieldEnum | YoutubeChannelSubscriptionScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model OAuthAccount
   */

  export type AggregateOAuthAccount = {
    _count: OAuthAccountCountAggregateOutputType | null
    _min: OAuthAccountMinAggregateOutputType | null
    _max: OAuthAccountMaxAggregateOutputType | null
  }

  export type OAuthAccountMinAggregateOutputType = {
    id: string | null
    userId: string | null
    provider: $Enums.OAuthProvider | null
    providerAccountId: string | null
    accessTokenEncrypted: string | null
    refreshTokenEncrypted: string | null
    tokenExpiresAt: Date | null
    scope: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OAuthAccountMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    provider: $Enums.OAuthProvider | null
    providerAccountId: string | null
    accessTokenEncrypted: string | null
    refreshTokenEncrypted: string | null
    tokenExpiresAt: Date | null
    scope: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OAuthAccountCountAggregateOutputType = {
    id: number
    userId: number
    provider: number
    providerAccountId: number
    accessTokenEncrypted: number
    refreshTokenEncrypted: number
    tokenExpiresAt: number
    scope: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OAuthAccountMinAggregateInputType = {
    id?: true
    userId?: true
    provider?: true
    providerAccountId?: true
    accessTokenEncrypted?: true
    refreshTokenEncrypted?: true
    tokenExpiresAt?: true
    scope?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OAuthAccountMaxAggregateInputType = {
    id?: true
    userId?: true
    provider?: true
    providerAccountId?: true
    accessTokenEncrypted?: true
    refreshTokenEncrypted?: true
    tokenExpiresAt?: true
    scope?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OAuthAccountCountAggregateInputType = {
    id?: true
    userId?: true
    provider?: true
    providerAccountId?: true
    accessTokenEncrypted?: true
    refreshTokenEncrypted?: true
    tokenExpiresAt?: true
    scope?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OAuthAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OAuthAccount to aggregate.
     */
    where?: OAuthAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OAuthAccounts to fetch.
     */
    orderBy?: OAuthAccountOrderByWithRelationInput | OAuthAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OAuthAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OAuthAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OAuthAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OAuthAccounts
    **/
    _count?: true | OAuthAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OAuthAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OAuthAccountMaxAggregateInputType
  }

  export type GetOAuthAccountAggregateType<T extends OAuthAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateOAuthAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOAuthAccount[P]>
      : GetScalarType<T[P], AggregateOAuthAccount[P]>
  }




  export type OAuthAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OAuthAccountWhereInput
    orderBy?: OAuthAccountOrderByWithAggregationInput | OAuthAccountOrderByWithAggregationInput[]
    by: OAuthAccountScalarFieldEnum[] | OAuthAccountScalarFieldEnum
    having?: OAuthAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OAuthAccountCountAggregateInputType | true
    _min?: OAuthAccountMinAggregateInputType
    _max?: OAuthAccountMaxAggregateInputType
  }

  export type OAuthAccountGroupByOutputType = {
    id: string
    userId: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt: Date | null
    scope: string
    createdAt: Date
    updatedAt: Date
    _count: OAuthAccountCountAggregateOutputType | null
    _min: OAuthAccountMinAggregateOutputType | null
    _max: OAuthAccountMaxAggregateOutputType | null
  }

  type GetOAuthAccountGroupByPayload<T extends OAuthAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OAuthAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OAuthAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OAuthAccountGroupByOutputType[P]>
            : GetScalarType<T[P], OAuthAccountGroupByOutputType[P]>
        }
      >
    >


  export type OAuthAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerAccountId?: boolean
    accessTokenEncrypted?: boolean
    refreshTokenEncrypted?: boolean
    tokenExpiresAt?: boolean
    scope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oAuthAccount"]>

  export type OAuthAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerAccountId?: boolean
    accessTokenEncrypted?: boolean
    refreshTokenEncrypted?: boolean
    tokenExpiresAt?: boolean
    scope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oAuthAccount"]>

  export type OAuthAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerAccountId?: boolean
    accessTokenEncrypted?: boolean
    refreshTokenEncrypted?: boolean
    tokenExpiresAt?: boolean
    scope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oAuthAccount"]>

  export type OAuthAccountSelectScalar = {
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerAccountId?: boolean
    accessTokenEncrypted?: boolean
    refreshTokenEncrypted?: boolean
    tokenExpiresAt?: boolean
    scope?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OAuthAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "provider" | "providerAccountId" | "accessTokenEncrypted" | "refreshTokenEncrypted" | "tokenExpiresAt" | "scope" | "createdAt" | "updatedAt", ExtArgs["result"]["oAuthAccount"]>
  export type OAuthAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type OAuthAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type OAuthAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $OAuthAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OAuthAccount"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      provider: $Enums.OAuthProvider
      providerAccountId: string
      accessTokenEncrypted: string
      refreshTokenEncrypted: string
      tokenExpiresAt: Date | null
      scope: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["oAuthAccount"]>
    composites: {}
  }

  type OAuthAccountGetPayload<S extends boolean | null | undefined | OAuthAccountDefaultArgs> = $Result.GetResult<Prisma.$OAuthAccountPayload, S>

  type OAuthAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OAuthAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OAuthAccountCountAggregateInputType | true
    }

  export interface OAuthAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OAuthAccount'], meta: { name: 'OAuthAccount' } }
    /**
     * Find zero or one OAuthAccount that matches the filter.
     * @param {OAuthAccountFindUniqueArgs} args - Arguments to find a OAuthAccount
     * @example
     * // Get one OAuthAccount
     * const oAuthAccount = await prisma.oAuthAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OAuthAccountFindUniqueArgs>(args: SelectSubset<T, OAuthAccountFindUniqueArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OAuthAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OAuthAccountFindUniqueOrThrowArgs} args - Arguments to find a OAuthAccount
     * @example
     * // Get one OAuthAccount
     * const oAuthAccount = await prisma.oAuthAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OAuthAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, OAuthAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OAuthAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountFindFirstArgs} args - Arguments to find a OAuthAccount
     * @example
     * // Get one OAuthAccount
     * const oAuthAccount = await prisma.oAuthAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OAuthAccountFindFirstArgs>(args?: SelectSubset<T, OAuthAccountFindFirstArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OAuthAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountFindFirstOrThrowArgs} args - Arguments to find a OAuthAccount
     * @example
     * // Get one OAuthAccount
     * const oAuthAccount = await prisma.oAuthAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OAuthAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, OAuthAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OAuthAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OAuthAccounts
     * const oAuthAccounts = await prisma.oAuthAccount.findMany()
     * 
     * // Get first 10 OAuthAccounts
     * const oAuthAccounts = await prisma.oAuthAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const oAuthAccountWithIdOnly = await prisma.oAuthAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OAuthAccountFindManyArgs>(args?: SelectSubset<T, OAuthAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OAuthAccount.
     * @param {OAuthAccountCreateArgs} args - Arguments to create a OAuthAccount.
     * @example
     * // Create one OAuthAccount
     * const OAuthAccount = await prisma.oAuthAccount.create({
     *   data: {
     *     // ... data to create a OAuthAccount
     *   }
     * })
     * 
     */
    create<T extends OAuthAccountCreateArgs>(args: SelectSubset<T, OAuthAccountCreateArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OAuthAccounts.
     * @param {OAuthAccountCreateManyArgs} args - Arguments to create many OAuthAccounts.
     * @example
     * // Create many OAuthAccounts
     * const oAuthAccount = await prisma.oAuthAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OAuthAccountCreateManyArgs>(args?: SelectSubset<T, OAuthAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OAuthAccounts and returns the data saved in the database.
     * @param {OAuthAccountCreateManyAndReturnArgs} args - Arguments to create many OAuthAccounts.
     * @example
     * // Create many OAuthAccounts
     * const oAuthAccount = await prisma.oAuthAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OAuthAccounts and only return the `id`
     * const oAuthAccountWithIdOnly = await prisma.oAuthAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OAuthAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, OAuthAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OAuthAccount.
     * @param {OAuthAccountDeleteArgs} args - Arguments to delete one OAuthAccount.
     * @example
     * // Delete one OAuthAccount
     * const OAuthAccount = await prisma.oAuthAccount.delete({
     *   where: {
     *     // ... filter to delete one OAuthAccount
     *   }
     * })
     * 
     */
    delete<T extends OAuthAccountDeleteArgs>(args: SelectSubset<T, OAuthAccountDeleteArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OAuthAccount.
     * @param {OAuthAccountUpdateArgs} args - Arguments to update one OAuthAccount.
     * @example
     * // Update one OAuthAccount
     * const oAuthAccount = await prisma.oAuthAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OAuthAccountUpdateArgs>(args: SelectSubset<T, OAuthAccountUpdateArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OAuthAccounts.
     * @param {OAuthAccountDeleteManyArgs} args - Arguments to filter OAuthAccounts to delete.
     * @example
     * // Delete a few OAuthAccounts
     * const { count } = await prisma.oAuthAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OAuthAccountDeleteManyArgs>(args?: SelectSubset<T, OAuthAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OAuthAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OAuthAccounts
     * const oAuthAccount = await prisma.oAuthAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OAuthAccountUpdateManyArgs>(args: SelectSubset<T, OAuthAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OAuthAccounts and returns the data updated in the database.
     * @param {OAuthAccountUpdateManyAndReturnArgs} args - Arguments to update many OAuthAccounts.
     * @example
     * // Update many OAuthAccounts
     * const oAuthAccount = await prisma.oAuthAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OAuthAccounts and only return the `id`
     * const oAuthAccountWithIdOnly = await prisma.oAuthAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OAuthAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, OAuthAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OAuthAccount.
     * @param {OAuthAccountUpsertArgs} args - Arguments to update or create a OAuthAccount.
     * @example
     * // Update or create a OAuthAccount
     * const oAuthAccount = await prisma.oAuthAccount.upsert({
     *   create: {
     *     // ... data to create a OAuthAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OAuthAccount we want to update
     *   }
     * })
     */
    upsert<T extends OAuthAccountUpsertArgs>(args: SelectSubset<T, OAuthAccountUpsertArgs<ExtArgs>>): Prisma__OAuthAccountClient<$Result.GetResult<Prisma.$OAuthAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OAuthAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountCountArgs} args - Arguments to filter OAuthAccounts to count.
     * @example
     * // Count the number of OAuthAccounts
     * const count = await prisma.oAuthAccount.count({
     *   where: {
     *     // ... the filter for the OAuthAccounts we want to count
     *   }
     * })
    **/
    count<T extends OAuthAccountCountArgs>(
      args?: Subset<T, OAuthAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OAuthAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OAuthAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OAuthAccountAggregateArgs>(args: Subset<T, OAuthAccountAggregateArgs>): Prisma.PrismaPromise<GetOAuthAccountAggregateType<T>>

    /**
     * Group by OAuthAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OAuthAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OAuthAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OAuthAccountGroupByArgs['orderBy'] }
        : { orderBy?: OAuthAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OAuthAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOAuthAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OAuthAccount model
   */
  readonly fields: OAuthAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OAuthAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OAuthAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OAuthAccount model
   */
  interface OAuthAccountFieldRefs {
    readonly id: FieldRef<"OAuthAccount", 'String'>
    readonly userId: FieldRef<"OAuthAccount", 'String'>
    readonly provider: FieldRef<"OAuthAccount", 'OAuthProvider'>
    readonly providerAccountId: FieldRef<"OAuthAccount", 'String'>
    readonly accessTokenEncrypted: FieldRef<"OAuthAccount", 'String'>
    readonly refreshTokenEncrypted: FieldRef<"OAuthAccount", 'String'>
    readonly tokenExpiresAt: FieldRef<"OAuthAccount", 'DateTime'>
    readonly scope: FieldRef<"OAuthAccount", 'String'>
    readonly createdAt: FieldRef<"OAuthAccount", 'DateTime'>
    readonly updatedAt: FieldRef<"OAuthAccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OAuthAccount findUnique
   */
  export type OAuthAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * Filter, which OAuthAccount to fetch.
     */
    where: OAuthAccountWhereUniqueInput
  }

  /**
   * OAuthAccount findUniqueOrThrow
   */
  export type OAuthAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * Filter, which OAuthAccount to fetch.
     */
    where: OAuthAccountWhereUniqueInput
  }

  /**
   * OAuthAccount findFirst
   */
  export type OAuthAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * Filter, which OAuthAccount to fetch.
     */
    where?: OAuthAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OAuthAccounts to fetch.
     */
    orderBy?: OAuthAccountOrderByWithRelationInput | OAuthAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OAuthAccounts.
     */
    cursor?: OAuthAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OAuthAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OAuthAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OAuthAccounts.
     */
    distinct?: OAuthAccountScalarFieldEnum | OAuthAccountScalarFieldEnum[]
  }

  /**
   * OAuthAccount findFirstOrThrow
   */
  export type OAuthAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * Filter, which OAuthAccount to fetch.
     */
    where?: OAuthAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OAuthAccounts to fetch.
     */
    orderBy?: OAuthAccountOrderByWithRelationInput | OAuthAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OAuthAccounts.
     */
    cursor?: OAuthAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OAuthAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OAuthAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OAuthAccounts.
     */
    distinct?: OAuthAccountScalarFieldEnum | OAuthAccountScalarFieldEnum[]
  }

  /**
   * OAuthAccount findMany
   */
  export type OAuthAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * Filter, which OAuthAccounts to fetch.
     */
    where?: OAuthAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OAuthAccounts to fetch.
     */
    orderBy?: OAuthAccountOrderByWithRelationInput | OAuthAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OAuthAccounts.
     */
    cursor?: OAuthAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OAuthAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OAuthAccounts.
     */
    skip?: number
    distinct?: OAuthAccountScalarFieldEnum | OAuthAccountScalarFieldEnum[]
  }

  /**
   * OAuthAccount create
   */
  export type OAuthAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a OAuthAccount.
     */
    data: XOR<OAuthAccountCreateInput, OAuthAccountUncheckedCreateInput>
  }

  /**
   * OAuthAccount createMany
   */
  export type OAuthAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OAuthAccounts.
     */
    data: OAuthAccountCreateManyInput | OAuthAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OAuthAccount createManyAndReturn
   */
  export type OAuthAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * The data used to create many OAuthAccounts.
     */
    data: OAuthAccountCreateManyInput | OAuthAccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OAuthAccount update
   */
  export type OAuthAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a OAuthAccount.
     */
    data: XOR<OAuthAccountUpdateInput, OAuthAccountUncheckedUpdateInput>
    /**
     * Choose, which OAuthAccount to update.
     */
    where: OAuthAccountWhereUniqueInput
  }

  /**
   * OAuthAccount updateMany
   */
  export type OAuthAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OAuthAccounts.
     */
    data: XOR<OAuthAccountUpdateManyMutationInput, OAuthAccountUncheckedUpdateManyInput>
    /**
     * Filter which OAuthAccounts to update
     */
    where?: OAuthAccountWhereInput
    /**
     * Limit how many OAuthAccounts to update.
     */
    limit?: number
  }

  /**
   * OAuthAccount updateManyAndReturn
   */
  export type OAuthAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * The data used to update OAuthAccounts.
     */
    data: XOR<OAuthAccountUpdateManyMutationInput, OAuthAccountUncheckedUpdateManyInput>
    /**
     * Filter which OAuthAccounts to update
     */
    where?: OAuthAccountWhereInput
    /**
     * Limit how many OAuthAccounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OAuthAccount upsert
   */
  export type OAuthAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the OAuthAccount to update in case it exists.
     */
    where: OAuthAccountWhereUniqueInput
    /**
     * In case the OAuthAccount found by the `where` argument doesn't exist, create a new OAuthAccount with this data.
     */
    create: XOR<OAuthAccountCreateInput, OAuthAccountUncheckedCreateInput>
    /**
     * In case the OAuthAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OAuthAccountUpdateInput, OAuthAccountUncheckedUpdateInput>
  }

  /**
   * OAuthAccount delete
   */
  export type OAuthAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
    /**
     * Filter which OAuthAccount to delete.
     */
    where: OAuthAccountWhereUniqueInput
  }

  /**
   * OAuthAccount deleteMany
   */
  export type OAuthAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OAuthAccounts to delete
     */
    where?: OAuthAccountWhereInput
    /**
     * Limit how many OAuthAccounts to delete.
     */
    limit?: number
  }

  /**
   * OAuthAccount without action
   */
  export type OAuthAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OAuthAccount
     */
    select?: OAuthAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OAuthAccount
     */
    omit?: OAuthAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OAuthAccountInclude<ExtArgs> | null
  }


  /**
   * Model YoutubeChannel
   */

  export type AggregateYoutubeChannel = {
    _count: YoutubeChannelCountAggregateOutputType | null
    _min: YoutubeChannelMinAggregateOutputType | null
    _max: YoutubeChannelMaxAggregateOutputType | null
  }

  export type YoutubeChannelMinAggregateOutputType = {
    id: string | null
    youtubeChannelId: string | null
    title: string | null
    handle: string | null
    isActive: boolean | null
    lastSyncedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YoutubeChannelMaxAggregateOutputType = {
    id: string | null
    youtubeChannelId: string | null
    title: string | null
    handle: string | null
    isActive: boolean | null
    lastSyncedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YoutubeChannelCountAggregateOutputType = {
    id: number
    youtubeChannelId: number
    title: number
    handle: number
    isActive: number
    lastSyncedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type YoutubeChannelMinAggregateInputType = {
    id?: true
    youtubeChannelId?: true
    title?: true
    handle?: true
    isActive?: true
    lastSyncedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YoutubeChannelMaxAggregateInputType = {
    id?: true
    youtubeChannelId?: true
    title?: true
    handle?: true
    isActive?: true
    lastSyncedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YoutubeChannelCountAggregateInputType = {
    id?: true
    youtubeChannelId?: true
    title?: true
    handle?: true
    isActive?: true
    lastSyncedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type YoutubeChannelAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YoutubeChannel to aggregate.
     */
    where?: YoutubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannels to fetch.
     */
    orderBy?: YoutubeChannelOrderByWithRelationInput | YoutubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: YoutubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned YoutubeChannels
    **/
    _count?: true | YoutubeChannelCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: YoutubeChannelMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: YoutubeChannelMaxAggregateInputType
  }

  export type GetYoutubeChannelAggregateType<T extends YoutubeChannelAggregateArgs> = {
        [P in keyof T & keyof AggregateYoutubeChannel]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateYoutubeChannel[P]>
      : GetScalarType<T[P], AggregateYoutubeChannel[P]>
  }




  export type YoutubeChannelGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YoutubeChannelWhereInput
    orderBy?: YoutubeChannelOrderByWithAggregationInput | YoutubeChannelOrderByWithAggregationInput[]
    by: YoutubeChannelScalarFieldEnum[] | YoutubeChannelScalarFieldEnum
    having?: YoutubeChannelScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: YoutubeChannelCountAggregateInputType | true
    _min?: YoutubeChannelMinAggregateInputType
    _max?: YoutubeChannelMaxAggregateInputType
  }

  export type YoutubeChannelGroupByOutputType = {
    id: string
    youtubeChannelId: string
    title: string
    handle: string | null
    isActive: boolean
    lastSyncedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: YoutubeChannelCountAggregateOutputType | null
    _min: YoutubeChannelMinAggregateOutputType | null
    _max: YoutubeChannelMaxAggregateOutputType | null
  }

  type GetYoutubeChannelGroupByPayload<T extends YoutubeChannelGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<YoutubeChannelGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof YoutubeChannelGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], YoutubeChannelGroupByOutputType[P]>
            : GetScalarType<T[P], YoutubeChannelGroupByOutputType[P]>
        }
      >
    >


  export type YoutubeChannelSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    youtubeChannelId?: boolean
    title?: boolean
    handle?: boolean
    isActive?: boolean
    lastSyncedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    subscriptions?: boolean | YoutubeChannel$subscriptionsArgs<ExtArgs>
    videos?: boolean | YoutubeChannel$videosArgs<ExtArgs>
    _count?: boolean | YoutubeChannelCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeChannel"]>

  export type YoutubeChannelSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    youtubeChannelId?: boolean
    title?: boolean
    handle?: boolean
    isActive?: boolean
    lastSyncedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["youtubeChannel"]>

  export type YoutubeChannelSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    youtubeChannelId?: boolean
    title?: boolean
    handle?: boolean
    isActive?: boolean
    lastSyncedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["youtubeChannel"]>

  export type YoutubeChannelSelectScalar = {
    id?: boolean
    youtubeChannelId?: boolean
    title?: boolean
    handle?: boolean
    isActive?: boolean
    lastSyncedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type YoutubeChannelOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "youtubeChannelId" | "title" | "handle" | "isActive" | "lastSyncedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["youtubeChannel"]>
  export type YoutubeChannelInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | YoutubeChannel$subscriptionsArgs<ExtArgs>
    videos?: boolean | YoutubeChannel$videosArgs<ExtArgs>
    _count?: boolean | YoutubeChannelCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type YoutubeChannelIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type YoutubeChannelIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $YoutubeChannelPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "YoutubeChannel"
    objects: {
      subscriptions: Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>[]
      videos: Prisma.$YoutubeVideoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      youtubeChannelId: string
      title: string
      handle: string | null
      isActive: boolean
      lastSyncedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["youtubeChannel"]>
    composites: {}
  }

  type YoutubeChannelGetPayload<S extends boolean | null | undefined | YoutubeChannelDefaultArgs> = $Result.GetResult<Prisma.$YoutubeChannelPayload, S>

  type YoutubeChannelCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<YoutubeChannelFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: YoutubeChannelCountAggregateInputType | true
    }

  export interface YoutubeChannelDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['YoutubeChannel'], meta: { name: 'YoutubeChannel' } }
    /**
     * Find zero or one YoutubeChannel that matches the filter.
     * @param {YoutubeChannelFindUniqueArgs} args - Arguments to find a YoutubeChannel
     * @example
     * // Get one YoutubeChannel
     * const youtubeChannel = await prisma.youtubeChannel.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends YoutubeChannelFindUniqueArgs>(args: SelectSubset<T, YoutubeChannelFindUniqueArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one YoutubeChannel that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {YoutubeChannelFindUniqueOrThrowArgs} args - Arguments to find a YoutubeChannel
     * @example
     * // Get one YoutubeChannel
     * const youtubeChannel = await prisma.youtubeChannel.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends YoutubeChannelFindUniqueOrThrowArgs>(args: SelectSubset<T, YoutubeChannelFindUniqueOrThrowArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YoutubeChannel that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelFindFirstArgs} args - Arguments to find a YoutubeChannel
     * @example
     * // Get one YoutubeChannel
     * const youtubeChannel = await prisma.youtubeChannel.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends YoutubeChannelFindFirstArgs>(args?: SelectSubset<T, YoutubeChannelFindFirstArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YoutubeChannel that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelFindFirstOrThrowArgs} args - Arguments to find a YoutubeChannel
     * @example
     * // Get one YoutubeChannel
     * const youtubeChannel = await prisma.youtubeChannel.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends YoutubeChannelFindFirstOrThrowArgs>(args?: SelectSubset<T, YoutubeChannelFindFirstOrThrowArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more YoutubeChannels that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all YoutubeChannels
     * const youtubeChannels = await prisma.youtubeChannel.findMany()
     * 
     * // Get first 10 YoutubeChannels
     * const youtubeChannels = await prisma.youtubeChannel.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const youtubeChannelWithIdOnly = await prisma.youtubeChannel.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends YoutubeChannelFindManyArgs>(args?: SelectSubset<T, YoutubeChannelFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a YoutubeChannel.
     * @param {YoutubeChannelCreateArgs} args - Arguments to create a YoutubeChannel.
     * @example
     * // Create one YoutubeChannel
     * const YoutubeChannel = await prisma.youtubeChannel.create({
     *   data: {
     *     // ... data to create a YoutubeChannel
     *   }
     * })
     * 
     */
    create<T extends YoutubeChannelCreateArgs>(args: SelectSubset<T, YoutubeChannelCreateArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many YoutubeChannels.
     * @param {YoutubeChannelCreateManyArgs} args - Arguments to create many YoutubeChannels.
     * @example
     * // Create many YoutubeChannels
     * const youtubeChannel = await prisma.youtubeChannel.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends YoutubeChannelCreateManyArgs>(args?: SelectSubset<T, YoutubeChannelCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many YoutubeChannels and returns the data saved in the database.
     * @param {YoutubeChannelCreateManyAndReturnArgs} args - Arguments to create many YoutubeChannels.
     * @example
     * // Create many YoutubeChannels
     * const youtubeChannel = await prisma.youtubeChannel.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many YoutubeChannels and only return the `id`
     * const youtubeChannelWithIdOnly = await prisma.youtubeChannel.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends YoutubeChannelCreateManyAndReturnArgs>(args?: SelectSubset<T, YoutubeChannelCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a YoutubeChannel.
     * @param {YoutubeChannelDeleteArgs} args - Arguments to delete one YoutubeChannel.
     * @example
     * // Delete one YoutubeChannel
     * const YoutubeChannel = await prisma.youtubeChannel.delete({
     *   where: {
     *     // ... filter to delete one YoutubeChannel
     *   }
     * })
     * 
     */
    delete<T extends YoutubeChannelDeleteArgs>(args: SelectSubset<T, YoutubeChannelDeleteArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one YoutubeChannel.
     * @param {YoutubeChannelUpdateArgs} args - Arguments to update one YoutubeChannel.
     * @example
     * // Update one YoutubeChannel
     * const youtubeChannel = await prisma.youtubeChannel.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends YoutubeChannelUpdateArgs>(args: SelectSubset<T, YoutubeChannelUpdateArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more YoutubeChannels.
     * @param {YoutubeChannelDeleteManyArgs} args - Arguments to filter YoutubeChannels to delete.
     * @example
     * // Delete a few YoutubeChannels
     * const { count } = await prisma.youtubeChannel.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends YoutubeChannelDeleteManyArgs>(args?: SelectSubset<T, YoutubeChannelDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YoutubeChannels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many YoutubeChannels
     * const youtubeChannel = await prisma.youtubeChannel.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends YoutubeChannelUpdateManyArgs>(args: SelectSubset<T, YoutubeChannelUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YoutubeChannels and returns the data updated in the database.
     * @param {YoutubeChannelUpdateManyAndReturnArgs} args - Arguments to update many YoutubeChannels.
     * @example
     * // Update many YoutubeChannels
     * const youtubeChannel = await prisma.youtubeChannel.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more YoutubeChannels and only return the `id`
     * const youtubeChannelWithIdOnly = await prisma.youtubeChannel.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends YoutubeChannelUpdateManyAndReturnArgs>(args: SelectSubset<T, YoutubeChannelUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one YoutubeChannel.
     * @param {YoutubeChannelUpsertArgs} args - Arguments to update or create a YoutubeChannel.
     * @example
     * // Update or create a YoutubeChannel
     * const youtubeChannel = await prisma.youtubeChannel.upsert({
     *   create: {
     *     // ... data to create a YoutubeChannel
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the YoutubeChannel we want to update
     *   }
     * })
     */
    upsert<T extends YoutubeChannelUpsertArgs>(args: SelectSubset<T, YoutubeChannelUpsertArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of YoutubeChannels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelCountArgs} args - Arguments to filter YoutubeChannels to count.
     * @example
     * // Count the number of YoutubeChannels
     * const count = await prisma.youtubeChannel.count({
     *   where: {
     *     // ... the filter for the YoutubeChannels we want to count
     *   }
     * })
    **/
    count<T extends YoutubeChannelCountArgs>(
      args?: Subset<T, YoutubeChannelCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], YoutubeChannelCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a YoutubeChannel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends YoutubeChannelAggregateArgs>(args: Subset<T, YoutubeChannelAggregateArgs>): Prisma.PrismaPromise<GetYoutubeChannelAggregateType<T>>

    /**
     * Group by YoutubeChannel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends YoutubeChannelGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: YoutubeChannelGroupByArgs['orderBy'] }
        : { orderBy?: YoutubeChannelGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, YoutubeChannelGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetYoutubeChannelGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the YoutubeChannel model
   */
  readonly fields: YoutubeChannelFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for YoutubeChannel.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__YoutubeChannelClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subscriptions<T extends YoutubeChannel$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, YoutubeChannel$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    videos<T extends YoutubeChannel$videosArgs<ExtArgs> = {}>(args?: Subset<T, YoutubeChannel$videosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the YoutubeChannel model
   */
  interface YoutubeChannelFieldRefs {
    readonly id: FieldRef<"YoutubeChannel", 'String'>
    readonly youtubeChannelId: FieldRef<"YoutubeChannel", 'String'>
    readonly title: FieldRef<"YoutubeChannel", 'String'>
    readonly handle: FieldRef<"YoutubeChannel", 'String'>
    readonly isActive: FieldRef<"YoutubeChannel", 'Boolean'>
    readonly lastSyncedAt: FieldRef<"YoutubeChannel", 'DateTime'>
    readonly createdAt: FieldRef<"YoutubeChannel", 'DateTime'>
    readonly updatedAt: FieldRef<"YoutubeChannel", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * YoutubeChannel findUnique
   */
  export type YoutubeChannelFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannel to fetch.
     */
    where: YoutubeChannelWhereUniqueInput
  }

  /**
   * YoutubeChannel findUniqueOrThrow
   */
  export type YoutubeChannelFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannel to fetch.
     */
    where: YoutubeChannelWhereUniqueInput
  }

  /**
   * YoutubeChannel findFirst
   */
  export type YoutubeChannelFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannel to fetch.
     */
    where?: YoutubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannels to fetch.
     */
    orderBy?: YoutubeChannelOrderByWithRelationInput | YoutubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YoutubeChannels.
     */
    cursor?: YoutubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YoutubeChannels.
     */
    distinct?: YoutubeChannelScalarFieldEnum | YoutubeChannelScalarFieldEnum[]
  }

  /**
   * YoutubeChannel findFirstOrThrow
   */
  export type YoutubeChannelFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannel to fetch.
     */
    where?: YoutubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannels to fetch.
     */
    orderBy?: YoutubeChannelOrderByWithRelationInput | YoutubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YoutubeChannels.
     */
    cursor?: YoutubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YoutubeChannels.
     */
    distinct?: YoutubeChannelScalarFieldEnum | YoutubeChannelScalarFieldEnum[]
  }

  /**
   * YoutubeChannel findMany
   */
  export type YoutubeChannelFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannels to fetch.
     */
    where?: YoutubeChannelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannels to fetch.
     */
    orderBy?: YoutubeChannelOrderByWithRelationInput | YoutubeChannelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing YoutubeChannels.
     */
    cursor?: YoutubeChannelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannels.
     */
    skip?: number
    distinct?: YoutubeChannelScalarFieldEnum | YoutubeChannelScalarFieldEnum[]
  }

  /**
   * YoutubeChannel create
   */
  export type YoutubeChannelCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * The data needed to create a YoutubeChannel.
     */
    data: XOR<YoutubeChannelCreateInput, YoutubeChannelUncheckedCreateInput>
  }

  /**
   * YoutubeChannel createMany
   */
  export type YoutubeChannelCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many YoutubeChannels.
     */
    data: YoutubeChannelCreateManyInput | YoutubeChannelCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * YoutubeChannel createManyAndReturn
   */
  export type YoutubeChannelCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * The data used to create many YoutubeChannels.
     */
    data: YoutubeChannelCreateManyInput | YoutubeChannelCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * YoutubeChannel update
   */
  export type YoutubeChannelUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * The data needed to update a YoutubeChannel.
     */
    data: XOR<YoutubeChannelUpdateInput, YoutubeChannelUncheckedUpdateInput>
    /**
     * Choose, which YoutubeChannel to update.
     */
    where: YoutubeChannelWhereUniqueInput
  }

  /**
   * YoutubeChannel updateMany
   */
  export type YoutubeChannelUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update YoutubeChannels.
     */
    data: XOR<YoutubeChannelUpdateManyMutationInput, YoutubeChannelUncheckedUpdateManyInput>
    /**
     * Filter which YoutubeChannels to update
     */
    where?: YoutubeChannelWhereInput
    /**
     * Limit how many YoutubeChannels to update.
     */
    limit?: number
  }

  /**
   * YoutubeChannel updateManyAndReturn
   */
  export type YoutubeChannelUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * The data used to update YoutubeChannels.
     */
    data: XOR<YoutubeChannelUpdateManyMutationInput, YoutubeChannelUncheckedUpdateManyInput>
    /**
     * Filter which YoutubeChannels to update
     */
    where?: YoutubeChannelWhereInput
    /**
     * Limit how many YoutubeChannels to update.
     */
    limit?: number
  }

  /**
   * YoutubeChannel upsert
   */
  export type YoutubeChannelUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * The filter to search for the YoutubeChannel to update in case it exists.
     */
    where: YoutubeChannelWhereUniqueInput
    /**
     * In case the YoutubeChannel found by the `where` argument doesn't exist, create a new YoutubeChannel with this data.
     */
    create: XOR<YoutubeChannelCreateInput, YoutubeChannelUncheckedCreateInput>
    /**
     * In case the YoutubeChannel was found with the provided `where` argument, update it with this data.
     */
    update: XOR<YoutubeChannelUpdateInput, YoutubeChannelUncheckedUpdateInput>
  }

  /**
   * YoutubeChannel delete
   */
  export type YoutubeChannelDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
    /**
     * Filter which YoutubeChannel to delete.
     */
    where: YoutubeChannelWhereUniqueInput
  }

  /**
   * YoutubeChannel deleteMany
   */
  export type YoutubeChannelDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YoutubeChannels to delete
     */
    where?: YoutubeChannelWhereInput
    /**
     * Limit how many YoutubeChannels to delete.
     */
    limit?: number
  }

  /**
   * YoutubeChannel.subscriptions
   */
  export type YoutubeChannel$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    where?: YoutubeChannelSubscriptionWhereInput
    orderBy?: YoutubeChannelSubscriptionOrderByWithRelationInput | YoutubeChannelSubscriptionOrderByWithRelationInput[]
    cursor?: YoutubeChannelSubscriptionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: YoutubeChannelSubscriptionScalarFieldEnum | YoutubeChannelSubscriptionScalarFieldEnum[]
  }

  /**
   * YoutubeChannel.videos
   */
  export type YoutubeChannel$videosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    where?: YoutubeVideoWhereInput
    orderBy?: YoutubeVideoOrderByWithRelationInput | YoutubeVideoOrderByWithRelationInput[]
    cursor?: YoutubeVideoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: YoutubeVideoScalarFieldEnum | YoutubeVideoScalarFieldEnum[]
  }

  /**
   * YoutubeChannel without action
   */
  export type YoutubeChannelDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannel
     */
    select?: YoutubeChannelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannel
     */
    omit?: YoutubeChannelOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelInclude<ExtArgs> | null
  }


  /**
   * Model YoutubeChannelSubscription
   */

  export type AggregateYoutubeChannelSubscription = {
    _count: YoutubeChannelSubscriptionCountAggregateOutputType | null
    _min: YoutubeChannelSubscriptionMinAggregateOutputType | null
    _max: YoutubeChannelSubscriptionMaxAggregateOutputType | null
  }

  export type YoutubeChannelSubscriptionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    channelId: string | null
    subscriptionStatus: $Enums.SubscriptionStatus | null
    subscribedAt: Date | null
    lastSeenAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YoutubeChannelSubscriptionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    channelId: string | null
    subscriptionStatus: $Enums.SubscriptionStatus | null
    subscribedAt: Date | null
    lastSeenAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YoutubeChannelSubscriptionCountAggregateOutputType = {
    id: number
    userId: number
    channelId: number
    subscriptionStatus: number
    subscribedAt: number
    lastSeenAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type YoutubeChannelSubscriptionMinAggregateInputType = {
    id?: true
    userId?: true
    channelId?: true
    subscriptionStatus?: true
    subscribedAt?: true
    lastSeenAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YoutubeChannelSubscriptionMaxAggregateInputType = {
    id?: true
    userId?: true
    channelId?: true
    subscriptionStatus?: true
    subscribedAt?: true
    lastSeenAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YoutubeChannelSubscriptionCountAggregateInputType = {
    id?: true
    userId?: true
    channelId?: true
    subscriptionStatus?: true
    subscribedAt?: true
    lastSeenAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type YoutubeChannelSubscriptionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YoutubeChannelSubscription to aggregate.
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannelSubscriptions to fetch.
     */
    orderBy?: YoutubeChannelSubscriptionOrderByWithRelationInput | YoutubeChannelSubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: YoutubeChannelSubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannelSubscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannelSubscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned YoutubeChannelSubscriptions
    **/
    _count?: true | YoutubeChannelSubscriptionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: YoutubeChannelSubscriptionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: YoutubeChannelSubscriptionMaxAggregateInputType
  }

  export type GetYoutubeChannelSubscriptionAggregateType<T extends YoutubeChannelSubscriptionAggregateArgs> = {
        [P in keyof T & keyof AggregateYoutubeChannelSubscription]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateYoutubeChannelSubscription[P]>
      : GetScalarType<T[P], AggregateYoutubeChannelSubscription[P]>
  }




  export type YoutubeChannelSubscriptionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YoutubeChannelSubscriptionWhereInput
    orderBy?: YoutubeChannelSubscriptionOrderByWithAggregationInput | YoutubeChannelSubscriptionOrderByWithAggregationInput[]
    by: YoutubeChannelSubscriptionScalarFieldEnum[] | YoutubeChannelSubscriptionScalarFieldEnum
    having?: YoutubeChannelSubscriptionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: YoutubeChannelSubscriptionCountAggregateInputType | true
    _min?: YoutubeChannelSubscriptionMinAggregateInputType
    _max?: YoutubeChannelSubscriptionMaxAggregateInputType
  }

  export type YoutubeChannelSubscriptionGroupByOutputType = {
    id: string
    userId: string
    channelId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt: Date | null
    lastSeenAt: Date
    createdAt: Date
    updatedAt: Date
    _count: YoutubeChannelSubscriptionCountAggregateOutputType | null
    _min: YoutubeChannelSubscriptionMinAggregateOutputType | null
    _max: YoutubeChannelSubscriptionMaxAggregateOutputType | null
  }

  type GetYoutubeChannelSubscriptionGroupByPayload<T extends YoutubeChannelSubscriptionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<YoutubeChannelSubscriptionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof YoutubeChannelSubscriptionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], YoutubeChannelSubscriptionGroupByOutputType[P]>
            : GetScalarType<T[P], YoutubeChannelSubscriptionGroupByOutputType[P]>
        }
      >
    >


  export type YoutubeChannelSubscriptionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    channelId?: boolean
    subscriptionStatus?: boolean
    subscribedAt?: boolean
    lastSeenAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeChannelSubscription"]>

  export type YoutubeChannelSubscriptionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    channelId?: boolean
    subscriptionStatus?: boolean
    subscribedAt?: boolean
    lastSeenAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeChannelSubscription"]>

  export type YoutubeChannelSubscriptionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    channelId?: boolean
    subscriptionStatus?: boolean
    subscribedAt?: boolean
    lastSeenAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeChannelSubscription"]>

  export type YoutubeChannelSubscriptionSelectScalar = {
    id?: boolean
    userId?: boolean
    channelId?: boolean
    subscriptionStatus?: boolean
    subscribedAt?: boolean
    lastSeenAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type YoutubeChannelSubscriptionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "channelId" | "subscriptionStatus" | "subscribedAt" | "lastSeenAt" | "createdAt" | "updatedAt", ExtArgs["result"]["youtubeChannelSubscription"]>
  export type YoutubeChannelSubscriptionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }
  export type YoutubeChannelSubscriptionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }
  export type YoutubeChannelSubscriptionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }

  export type $YoutubeChannelSubscriptionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "YoutubeChannelSubscription"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      channel: Prisma.$YoutubeChannelPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      channelId: string
      subscriptionStatus: $Enums.SubscriptionStatus
      subscribedAt: Date | null
      lastSeenAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["youtubeChannelSubscription"]>
    composites: {}
  }

  type YoutubeChannelSubscriptionGetPayload<S extends boolean | null | undefined | YoutubeChannelSubscriptionDefaultArgs> = $Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload, S>

  type YoutubeChannelSubscriptionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<YoutubeChannelSubscriptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: YoutubeChannelSubscriptionCountAggregateInputType | true
    }

  export interface YoutubeChannelSubscriptionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['YoutubeChannelSubscription'], meta: { name: 'YoutubeChannelSubscription' } }
    /**
     * Find zero or one YoutubeChannelSubscription that matches the filter.
     * @param {YoutubeChannelSubscriptionFindUniqueArgs} args - Arguments to find a YoutubeChannelSubscription
     * @example
     * // Get one YoutubeChannelSubscription
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends YoutubeChannelSubscriptionFindUniqueArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionFindUniqueArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one YoutubeChannelSubscription that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {YoutubeChannelSubscriptionFindUniqueOrThrowArgs} args - Arguments to find a YoutubeChannelSubscription
     * @example
     * // Get one YoutubeChannelSubscription
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends YoutubeChannelSubscriptionFindUniqueOrThrowArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YoutubeChannelSubscription that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionFindFirstArgs} args - Arguments to find a YoutubeChannelSubscription
     * @example
     * // Get one YoutubeChannelSubscription
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends YoutubeChannelSubscriptionFindFirstArgs>(args?: SelectSubset<T, YoutubeChannelSubscriptionFindFirstArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YoutubeChannelSubscription that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionFindFirstOrThrowArgs} args - Arguments to find a YoutubeChannelSubscription
     * @example
     * // Get one YoutubeChannelSubscription
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends YoutubeChannelSubscriptionFindFirstOrThrowArgs>(args?: SelectSubset<T, YoutubeChannelSubscriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more YoutubeChannelSubscriptions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all YoutubeChannelSubscriptions
     * const youtubeChannelSubscriptions = await prisma.youtubeChannelSubscription.findMany()
     * 
     * // Get first 10 YoutubeChannelSubscriptions
     * const youtubeChannelSubscriptions = await prisma.youtubeChannelSubscription.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const youtubeChannelSubscriptionWithIdOnly = await prisma.youtubeChannelSubscription.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends YoutubeChannelSubscriptionFindManyArgs>(args?: SelectSubset<T, YoutubeChannelSubscriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a YoutubeChannelSubscription.
     * @param {YoutubeChannelSubscriptionCreateArgs} args - Arguments to create a YoutubeChannelSubscription.
     * @example
     * // Create one YoutubeChannelSubscription
     * const YoutubeChannelSubscription = await prisma.youtubeChannelSubscription.create({
     *   data: {
     *     // ... data to create a YoutubeChannelSubscription
     *   }
     * })
     * 
     */
    create<T extends YoutubeChannelSubscriptionCreateArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionCreateArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many YoutubeChannelSubscriptions.
     * @param {YoutubeChannelSubscriptionCreateManyArgs} args - Arguments to create many YoutubeChannelSubscriptions.
     * @example
     * // Create many YoutubeChannelSubscriptions
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends YoutubeChannelSubscriptionCreateManyArgs>(args?: SelectSubset<T, YoutubeChannelSubscriptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many YoutubeChannelSubscriptions and returns the data saved in the database.
     * @param {YoutubeChannelSubscriptionCreateManyAndReturnArgs} args - Arguments to create many YoutubeChannelSubscriptions.
     * @example
     * // Create many YoutubeChannelSubscriptions
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many YoutubeChannelSubscriptions and only return the `id`
     * const youtubeChannelSubscriptionWithIdOnly = await prisma.youtubeChannelSubscription.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends YoutubeChannelSubscriptionCreateManyAndReturnArgs>(args?: SelectSubset<T, YoutubeChannelSubscriptionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a YoutubeChannelSubscription.
     * @param {YoutubeChannelSubscriptionDeleteArgs} args - Arguments to delete one YoutubeChannelSubscription.
     * @example
     * // Delete one YoutubeChannelSubscription
     * const YoutubeChannelSubscription = await prisma.youtubeChannelSubscription.delete({
     *   where: {
     *     // ... filter to delete one YoutubeChannelSubscription
     *   }
     * })
     * 
     */
    delete<T extends YoutubeChannelSubscriptionDeleteArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionDeleteArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one YoutubeChannelSubscription.
     * @param {YoutubeChannelSubscriptionUpdateArgs} args - Arguments to update one YoutubeChannelSubscription.
     * @example
     * // Update one YoutubeChannelSubscription
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends YoutubeChannelSubscriptionUpdateArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionUpdateArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more YoutubeChannelSubscriptions.
     * @param {YoutubeChannelSubscriptionDeleteManyArgs} args - Arguments to filter YoutubeChannelSubscriptions to delete.
     * @example
     * // Delete a few YoutubeChannelSubscriptions
     * const { count } = await prisma.youtubeChannelSubscription.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends YoutubeChannelSubscriptionDeleteManyArgs>(args?: SelectSubset<T, YoutubeChannelSubscriptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YoutubeChannelSubscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many YoutubeChannelSubscriptions
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends YoutubeChannelSubscriptionUpdateManyArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YoutubeChannelSubscriptions and returns the data updated in the database.
     * @param {YoutubeChannelSubscriptionUpdateManyAndReturnArgs} args - Arguments to update many YoutubeChannelSubscriptions.
     * @example
     * // Update many YoutubeChannelSubscriptions
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more YoutubeChannelSubscriptions and only return the `id`
     * const youtubeChannelSubscriptionWithIdOnly = await prisma.youtubeChannelSubscription.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends YoutubeChannelSubscriptionUpdateManyAndReturnArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one YoutubeChannelSubscription.
     * @param {YoutubeChannelSubscriptionUpsertArgs} args - Arguments to update or create a YoutubeChannelSubscription.
     * @example
     * // Update or create a YoutubeChannelSubscription
     * const youtubeChannelSubscription = await prisma.youtubeChannelSubscription.upsert({
     *   create: {
     *     // ... data to create a YoutubeChannelSubscription
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the YoutubeChannelSubscription we want to update
     *   }
     * })
     */
    upsert<T extends YoutubeChannelSubscriptionUpsertArgs>(args: SelectSubset<T, YoutubeChannelSubscriptionUpsertArgs<ExtArgs>>): Prisma__YoutubeChannelSubscriptionClient<$Result.GetResult<Prisma.$YoutubeChannelSubscriptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of YoutubeChannelSubscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionCountArgs} args - Arguments to filter YoutubeChannelSubscriptions to count.
     * @example
     * // Count the number of YoutubeChannelSubscriptions
     * const count = await prisma.youtubeChannelSubscription.count({
     *   where: {
     *     // ... the filter for the YoutubeChannelSubscriptions we want to count
     *   }
     * })
    **/
    count<T extends YoutubeChannelSubscriptionCountArgs>(
      args?: Subset<T, YoutubeChannelSubscriptionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], YoutubeChannelSubscriptionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a YoutubeChannelSubscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends YoutubeChannelSubscriptionAggregateArgs>(args: Subset<T, YoutubeChannelSubscriptionAggregateArgs>): Prisma.PrismaPromise<GetYoutubeChannelSubscriptionAggregateType<T>>

    /**
     * Group by YoutubeChannelSubscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeChannelSubscriptionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends YoutubeChannelSubscriptionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: YoutubeChannelSubscriptionGroupByArgs['orderBy'] }
        : { orderBy?: YoutubeChannelSubscriptionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, YoutubeChannelSubscriptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetYoutubeChannelSubscriptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the YoutubeChannelSubscription model
   */
  readonly fields: YoutubeChannelSubscriptionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for YoutubeChannelSubscription.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__YoutubeChannelSubscriptionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    channel<T extends YoutubeChannelDefaultArgs<ExtArgs> = {}>(args?: Subset<T, YoutubeChannelDefaultArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the YoutubeChannelSubscription model
   */
  interface YoutubeChannelSubscriptionFieldRefs {
    readonly id: FieldRef<"YoutubeChannelSubscription", 'String'>
    readonly userId: FieldRef<"YoutubeChannelSubscription", 'String'>
    readonly channelId: FieldRef<"YoutubeChannelSubscription", 'String'>
    readonly subscriptionStatus: FieldRef<"YoutubeChannelSubscription", 'SubscriptionStatus'>
    readonly subscribedAt: FieldRef<"YoutubeChannelSubscription", 'DateTime'>
    readonly lastSeenAt: FieldRef<"YoutubeChannelSubscription", 'DateTime'>
    readonly createdAt: FieldRef<"YoutubeChannelSubscription", 'DateTime'>
    readonly updatedAt: FieldRef<"YoutubeChannelSubscription", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * YoutubeChannelSubscription findUnique
   */
  export type YoutubeChannelSubscriptionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannelSubscription to fetch.
     */
    where: YoutubeChannelSubscriptionWhereUniqueInput
  }

  /**
   * YoutubeChannelSubscription findUniqueOrThrow
   */
  export type YoutubeChannelSubscriptionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannelSubscription to fetch.
     */
    where: YoutubeChannelSubscriptionWhereUniqueInput
  }

  /**
   * YoutubeChannelSubscription findFirst
   */
  export type YoutubeChannelSubscriptionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannelSubscription to fetch.
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannelSubscriptions to fetch.
     */
    orderBy?: YoutubeChannelSubscriptionOrderByWithRelationInput | YoutubeChannelSubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YoutubeChannelSubscriptions.
     */
    cursor?: YoutubeChannelSubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannelSubscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannelSubscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YoutubeChannelSubscriptions.
     */
    distinct?: YoutubeChannelSubscriptionScalarFieldEnum | YoutubeChannelSubscriptionScalarFieldEnum[]
  }

  /**
   * YoutubeChannelSubscription findFirstOrThrow
   */
  export type YoutubeChannelSubscriptionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannelSubscription to fetch.
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannelSubscriptions to fetch.
     */
    orderBy?: YoutubeChannelSubscriptionOrderByWithRelationInput | YoutubeChannelSubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YoutubeChannelSubscriptions.
     */
    cursor?: YoutubeChannelSubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannelSubscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannelSubscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YoutubeChannelSubscriptions.
     */
    distinct?: YoutubeChannelSubscriptionScalarFieldEnum | YoutubeChannelSubscriptionScalarFieldEnum[]
  }

  /**
   * YoutubeChannelSubscription findMany
   */
  export type YoutubeChannelSubscriptionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeChannelSubscriptions to fetch.
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeChannelSubscriptions to fetch.
     */
    orderBy?: YoutubeChannelSubscriptionOrderByWithRelationInput | YoutubeChannelSubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing YoutubeChannelSubscriptions.
     */
    cursor?: YoutubeChannelSubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeChannelSubscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeChannelSubscriptions.
     */
    skip?: number
    distinct?: YoutubeChannelSubscriptionScalarFieldEnum | YoutubeChannelSubscriptionScalarFieldEnum[]
  }

  /**
   * YoutubeChannelSubscription create
   */
  export type YoutubeChannelSubscriptionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * The data needed to create a YoutubeChannelSubscription.
     */
    data: XOR<YoutubeChannelSubscriptionCreateInput, YoutubeChannelSubscriptionUncheckedCreateInput>
  }

  /**
   * YoutubeChannelSubscription createMany
   */
  export type YoutubeChannelSubscriptionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many YoutubeChannelSubscriptions.
     */
    data: YoutubeChannelSubscriptionCreateManyInput | YoutubeChannelSubscriptionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * YoutubeChannelSubscription createManyAndReturn
   */
  export type YoutubeChannelSubscriptionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * The data used to create many YoutubeChannelSubscriptions.
     */
    data: YoutubeChannelSubscriptionCreateManyInput | YoutubeChannelSubscriptionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * YoutubeChannelSubscription update
   */
  export type YoutubeChannelSubscriptionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * The data needed to update a YoutubeChannelSubscription.
     */
    data: XOR<YoutubeChannelSubscriptionUpdateInput, YoutubeChannelSubscriptionUncheckedUpdateInput>
    /**
     * Choose, which YoutubeChannelSubscription to update.
     */
    where: YoutubeChannelSubscriptionWhereUniqueInput
  }

  /**
   * YoutubeChannelSubscription updateMany
   */
  export type YoutubeChannelSubscriptionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update YoutubeChannelSubscriptions.
     */
    data: XOR<YoutubeChannelSubscriptionUpdateManyMutationInput, YoutubeChannelSubscriptionUncheckedUpdateManyInput>
    /**
     * Filter which YoutubeChannelSubscriptions to update
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * Limit how many YoutubeChannelSubscriptions to update.
     */
    limit?: number
  }

  /**
   * YoutubeChannelSubscription updateManyAndReturn
   */
  export type YoutubeChannelSubscriptionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * The data used to update YoutubeChannelSubscriptions.
     */
    data: XOR<YoutubeChannelSubscriptionUpdateManyMutationInput, YoutubeChannelSubscriptionUncheckedUpdateManyInput>
    /**
     * Filter which YoutubeChannelSubscriptions to update
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * Limit how many YoutubeChannelSubscriptions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * YoutubeChannelSubscription upsert
   */
  export type YoutubeChannelSubscriptionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * The filter to search for the YoutubeChannelSubscription to update in case it exists.
     */
    where: YoutubeChannelSubscriptionWhereUniqueInput
    /**
     * In case the YoutubeChannelSubscription found by the `where` argument doesn't exist, create a new YoutubeChannelSubscription with this data.
     */
    create: XOR<YoutubeChannelSubscriptionCreateInput, YoutubeChannelSubscriptionUncheckedCreateInput>
    /**
     * In case the YoutubeChannelSubscription was found with the provided `where` argument, update it with this data.
     */
    update: XOR<YoutubeChannelSubscriptionUpdateInput, YoutubeChannelSubscriptionUncheckedUpdateInput>
  }

  /**
   * YoutubeChannelSubscription delete
   */
  export type YoutubeChannelSubscriptionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
    /**
     * Filter which YoutubeChannelSubscription to delete.
     */
    where: YoutubeChannelSubscriptionWhereUniqueInput
  }

  /**
   * YoutubeChannelSubscription deleteMany
   */
  export type YoutubeChannelSubscriptionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YoutubeChannelSubscriptions to delete
     */
    where?: YoutubeChannelSubscriptionWhereInput
    /**
     * Limit how many YoutubeChannelSubscriptions to delete.
     */
    limit?: number
  }

  /**
   * YoutubeChannelSubscription without action
   */
  export type YoutubeChannelSubscriptionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeChannelSubscription
     */
    select?: YoutubeChannelSubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeChannelSubscription
     */
    omit?: YoutubeChannelSubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeChannelSubscriptionInclude<ExtArgs> | null
  }


  /**
   * Model YoutubeVideo
   */

  export type AggregateYoutubeVideo = {
    _count: YoutubeVideoCountAggregateOutputType | null
    _avg: YoutubeVideoAvgAggregateOutputType | null
    _sum: YoutubeVideoSumAggregateOutputType | null
    _min: YoutubeVideoMinAggregateOutputType | null
    _max: YoutubeVideoMaxAggregateOutputType | null
  }

  export type YoutubeVideoAvgAggregateOutputType = {
    durationSeconds: number | null
    analysisRelevanceScore: number | null
  }

  export type YoutubeVideoSumAggregateOutputType = {
    durationSeconds: number | null
    analysisRelevanceScore: number | null
  }

  export type YoutubeVideoMinAggregateOutputType = {
    id: string | null
    youtubeVideoId: string | null
    channelId: string | null
    title: string | null
    description: string | null
    thumbnailUrl: string | null
    publishedAt: Date | null
    durationSeconds: number | null
    canonicalUrl: string | null
    isLive: boolean | null
    isPremiere: boolean | null
    detectedAt: Date | null
    analysisStatus: $Enums.VideoAnalysisStatus | null
    processingLifecycleStatus: $Enums.ProcessingLifecycleStatus | null
    analysisSummary: string | null
    analysisRelevanceScore: number | null
    analysisError: string | null
    analyzedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YoutubeVideoMaxAggregateOutputType = {
    id: string | null
    youtubeVideoId: string | null
    channelId: string | null
    title: string | null
    description: string | null
    thumbnailUrl: string | null
    publishedAt: Date | null
    durationSeconds: number | null
    canonicalUrl: string | null
    isLive: boolean | null
    isPremiere: boolean | null
    detectedAt: Date | null
    analysisStatus: $Enums.VideoAnalysisStatus | null
    processingLifecycleStatus: $Enums.ProcessingLifecycleStatus | null
    analysisSummary: string | null
    analysisRelevanceScore: number | null
    analysisError: string | null
    analyzedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type YoutubeVideoCountAggregateOutputType = {
    id: number
    youtubeVideoId: number
    channelId: number
    title: number
    description: number
    thumbnailUrl: number
    publishedAt: number
    durationSeconds: number
    canonicalUrl: number
    isLive: number
    isPremiere: number
    detectedAt: number
    analysisStatus: number
    processingLifecycleStatus: number
    analysisSummary: number
    analysisTopicsJson: number
    analysisClassificationJson: number
    analysisRelevanceScore: number
    analysisSignalsJson: number
    analysisError: number
    analyzedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type YoutubeVideoAvgAggregateInputType = {
    durationSeconds?: true
    analysisRelevanceScore?: true
  }

  export type YoutubeVideoSumAggregateInputType = {
    durationSeconds?: true
    analysisRelevanceScore?: true
  }

  export type YoutubeVideoMinAggregateInputType = {
    id?: true
    youtubeVideoId?: true
    channelId?: true
    title?: true
    description?: true
    thumbnailUrl?: true
    publishedAt?: true
    durationSeconds?: true
    canonicalUrl?: true
    isLive?: true
    isPremiere?: true
    detectedAt?: true
    analysisStatus?: true
    processingLifecycleStatus?: true
    analysisSummary?: true
    analysisRelevanceScore?: true
    analysisError?: true
    analyzedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YoutubeVideoMaxAggregateInputType = {
    id?: true
    youtubeVideoId?: true
    channelId?: true
    title?: true
    description?: true
    thumbnailUrl?: true
    publishedAt?: true
    durationSeconds?: true
    canonicalUrl?: true
    isLive?: true
    isPremiere?: true
    detectedAt?: true
    analysisStatus?: true
    processingLifecycleStatus?: true
    analysisSummary?: true
    analysisRelevanceScore?: true
    analysisError?: true
    analyzedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type YoutubeVideoCountAggregateInputType = {
    id?: true
    youtubeVideoId?: true
    channelId?: true
    title?: true
    description?: true
    thumbnailUrl?: true
    publishedAt?: true
    durationSeconds?: true
    canonicalUrl?: true
    isLive?: true
    isPremiere?: true
    detectedAt?: true
    analysisStatus?: true
    processingLifecycleStatus?: true
    analysisSummary?: true
    analysisTopicsJson?: true
    analysisClassificationJson?: true
    analysisRelevanceScore?: true
    analysisSignalsJson?: true
    analysisError?: true
    analyzedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type YoutubeVideoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YoutubeVideo to aggregate.
     */
    where?: YoutubeVideoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeVideos to fetch.
     */
    orderBy?: YoutubeVideoOrderByWithRelationInput | YoutubeVideoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: YoutubeVideoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeVideos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeVideos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned YoutubeVideos
    **/
    _count?: true | YoutubeVideoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: YoutubeVideoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: YoutubeVideoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: YoutubeVideoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: YoutubeVideoMaxAggregateInputType
  }

  export type GetYoutubeVideoAggregateType<T extends YoutubeVideoAggregateArgs> = {
        [P in keyof T & keyof AggregateYoutubeVideo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateYoutubeVideo[P]>
      : GetScalarType<T[P], AggregateYoutubeVideo[P]>
  }




  export type YoutubeVideoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: YoutubeVideoWhereInput
    orderBy?: YoutubeVideoOrderByWithAggregationInput | YoutubeVideoOrderByWithAggregationInput[]
    by: YoutubeVideoScalarFieldEnum[] | YoutubeVideoScalarFieldEnum
    having?: YoutubeVideoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: YoutubeVideoCountAggregateInputType | true
    _avg?: YoutubeVideoAvgAggregateInputType
    _sum?: YoutubeVideoSumAggregateInputType
    _min?: YoutubeVideoMinAggregateInputType
    _max?: YoutubeVideoMaxAggregateInputType
  }

  export type YoutubeVideoGroupByOutputType = {
    id: string
    youtubeVideoId: string
    channelId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date
    durationSeconds: number
    canonicalUrl: string
    isLive: boolean | null
    isPremiere: boolean | null
    detectedAt: Date
    analysisStatus: $Enums.VideoAnalysisStatus
    processingLifecycleStatus: $Enums.ProcessingLifecycleStatus
    analysisSummary: string | null
    analysisTopicsJson: JsonValue | null
    analysisClassificationJson: JsonValue | null
    analysisRelevanceScore: number | null
    analysisSignalsJson: JsonValue | null
    analysisError: string | null
    analyzedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: YoutubeVideoCountAggregateOutputType | null
    _avg: YoutubeVideoAvgAggregateOutputType | null
    _sum: YoutubeVideoSumAggregateOutputType | null
    _min: YoutubeVideoMinAggregateOutputType | null
    _max: YoutubeVideoMaxAggregateOutputType | null
  }

  type GetYoutubeVideoGroupByPayload<T extends YoutubeVideoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<YoutubeVideoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof YoutubeVideoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], YoutubeVideoGroupByOutputType[P]>
            : GetScalarType<T[P], YoutubeVideoGroupByOutputType[P]>
        }
      >
    >


  export type YoutubeVideoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    youtubeVideoId?: boolean
    channelId?: boolean
    title?: boolean
    description?: boolean
    thumbnailUrl?: boolean
    publishedAt?: boolean
    durationSeconds?: boolean
    canonicalUrl?: boolean
    isLive?: boolean
    isPremiere?: boolean
    detectedAt?: boolean
    analysisStatus?: boolean
    processingLifecycleStatus?: boolean
    analysisSummary?: boolean
    analysisTopicsJson?: boolean
    analysisClassificationJson?: boolean
    analysisRelevanceScore?: boolean
    analysisSignalsJson?: boolean
    analysisError?: boolean
    analyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
    jobExecutions?: boolean | YoutubeVideo$jobExecutionsArgs<ExtArgs>
    _count?: boolean | YoutubeVideoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeVideo"]>

  export type YoutubeVideoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    youtubeVideoId?: boolean
    channelId?: boolean
    title?: boolean
    description?: boolean
    thumbnailUrl?: boolean
    publishedAt?: boolean
    durationSeconds?: boolean
    canonicalUrl?: boolean
    isLive?: boolean
    isPremiere?: boolean
    detectedAt?: boolean
    analysisStatus?: boolean
    processingLifecycleStatus?: boolean
    analysisSummary?: boolean
    analysisTopicsJson?: boolean
    analysisClassificationJson?: boolean
    analysisRelevanceScore?: boolean
    analysisSignalsJson?: boolean
    analysisError?: boolean
    analyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeVideo"]>

  export type YoutubeVideoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    youtubeVideoId?: boolean
    channelId?: boolean
    title?: boolean
    description?: boolean
    thumbnailUrl?: boolean
    publishedAt?: boolean
    durationSeconds?: boolean
    canonicalUrl?: boolean
    isLive?: boolean
    isPremiere?: boolean
    detectedAt?: boolean
    analysisStatus?: boolean
    processingLifecycleStatus?: boolean
    analysisSummary?: boolean
    analysisTopicsJson?: boolean
    analysisClassificationJson?: boolean
    analysisRelevanceScore?: boolean
    analysisSignalsJson?: boolean
    analysisError?: boolean
    analyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["youtubeVideo"]>

  export type YoutubeVideoSelectScalar = {
    id?: boolean
    youtubeVideoId?: boolean
    channelId?: boolean
    title?: boolean
    description?: boolean
    thumbnailUrl?: boolean
    publishedAt?: boolean
    durationSeconds?: boolean
    canonicalUrl?: boolean
    isLive?: boolean
    isPremiere?: boolean
    detectedAt?: boolean
    analysisStatus?: boolean
    processingLifecycleStatus?: boolean
    analysisSummary?: boolean
    analysisTopicsJson?: boolean
    analysisClassificationJson?: boolean
    analysisRelevanceScore?: boolean
    analysisSignalsJson?: boolean
    analysisError?: boolean
    analyzedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type YoutubeVideoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "youtubeVideoId" | "channelId" | "title" | "description" | "thumbnailUrl" | "publishedAt" | "durationSeconds" | "canonicalUrl" | "isLive" | "isPremiere" | "detectedAt" | "analysisStatus" | "processingLifecycleStatus" | "analysisSummary" | "analysisTopicsJson" | "analysisClassificationJson" | "analysisRelevanceScore" | "analysisSignalsJson" | "analysisError" | "analyzedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["youtubeVideo"]>
  export type YoutubeVideoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
    jobExecutions?: boolean | YoutubeVideo$jobExecutionsArgs<ExtArgs>
    _count?: boolean | YoutubeVideoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type YoutubeVideoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }
  export type YoutubeVideoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    channel?: boolean | YoutubeChannelDefaultArgs<ExtArgs>
  }

  export type $YoutubeVideoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "YoutubeVideo"
    objects: {
      channel: Prisma.$YoutubeChannelPayload<ExtArgs>
      jobExecutions: Prisma.$JobExecutionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      youtubeVideoId: string
      channelId: string
      title: string
      description: string
      thumbnailUrl: string
      publishedAt: Date
      durationSeconds: number
      canonicalUrl: string
      isLive: boolean | null
      isPremiere: boolean | null
      detectedAt: Date
      analysisStatus: $Enums.VideoAnalysisStatus
      processingLifecycleStatus: $Enums.ProcessingLifecycleStatus
      analysisSummary: string | null
      analysisTopicsJson: Prisma.JsonValue | null
      analysisClassificationJson: Prisma.JsonValue | null
      analysisRelevanceScore: number | null
      analysisSignalsJson: Prisma.JsonValue | null
      analysisError: string | null
      analyzedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["youtubeVideo"]>
    composites: {}
  }

  type YoutubeVideoGetPayload<S extends boolean | null | undefined | YoutubeVideoDefaultArgs> = $Result.GetResult<Prisma.$YoutubeVideoPayload, S>

  type YoutubeVideoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<YoutubeVideoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: YoutubeVideoCountAggregateInputType | true
    }

  export interface YoutubeVideoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['YoutubeVideo'], meta: { name: 'YoutubeVideo' } }
    /**
     * Find zero or one YoutubeVideo that matches the filter.
     * @param {YoutubeVideoFindUniqueArgs} args - Arguments to find a YoutubeVideo
     * @example
     * // Get one YoutubeVideo
     * const youtubeVideo = await prisma.youtubeVideo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends YoutubeVideoFindUniqueArgs>(args: SelectSubset<T, YoutubeVideoFindUniqueArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one YoutubeVideo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {YoutubeVideoFindUniqueOrThrowArgs} args - Arguments to find a YoutubeVideo
     * @example
     * // Get one YoutubeVideo
     * const youtubeVideo = await prisma.youtubeVideo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends YoutubeVideoFindUniqueOrThrowArgs>(args: SelectSubset<T, YoutubeVideoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YoutubeVideo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoFindFirstArgs} args - Arguments to find a YoutubeVideo
     * @example
     * // Get one YoutubeVideo
     * const youtubeVideo = await prisma.youtubeVideo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends YoutubeVideoFindFirstArgs>(args?: SelectSubset<T, YoutubeVideoFindFirstArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first YoutubeVideo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoFindFirstOrThrowArgs} args - Arguments to find a YoutubeVideo
     * @example
     * // Get one YoutubeVideo
     * const youtubeVideo = await prisma.youtubeVideo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends YoutubeVideoFindFirstOrThrowArgs>(args?: SelectSubset<T, YoutubeVideoFindFirstOrThrowArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more YoutubeVideos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all YoutubeVideos
     * const youtubeVideos = await prisma.youtubeVideo.findMany()
     * 
     * // Get first 10 YoutubeVideos
     * const youtubeVideos = await prisma.youtubeVideo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const youtubeVideoWithIdOnly = await prisma.youtubeVideo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends YoutubeVideoFindManyArgs>(args?: SelectSubset<T, YoutubeVideoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a YoutubeVideo.
     * @param {YoutubeVideoCreateArgs} args - Arguments to create a YoutubeVideo.
     * @example
     * // Create one YoutubeVideo
     * const YoutubeVideo = await prisma.youtubeVideo.create({
     *   data: {
     *     // ... data to create a YoutubeVideo
     *   }
     * })
     * 
     */
    create<T extends YoutubeVideoCreateArgs>(args: SelectSubset<T, YoutubeVideoCreateArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many YoutubeVideos.
     * @param {YoutubeVideoCreateManyArgs} args - Arguments to create many YoutubeVideos.
     * @example
     * // Create many YoutubeVideos
     * const youtubeVideo = await prisma.youtubeVideo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends YoutubeVideoCreateManyArgs>(args?: SelectSubset<T, YoutubeVideoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many YoutubeVideos and returns the data saved in the database.
     * @param {YoutubeVideoCreateManyAndReturnArgs} args - Arguments to create many YoutubeVideos.
     * @example
     * // Create many YoutubeVideos
     * const youtubeVideo = await prisma.youtubeVideo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many YoutubeVideos and only return the `id`
     * const youtubeVideoWithIdOnly = await prisma.youtubeVideo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends YoutubeVideoCreateManyAndReturnArgs>(args?: SelectSubset<T, YoutubeVideoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a YoutubeVideo.
     * @param {YoutubeVideoDeleteArgs} args - Arguments to delete one YoutubeVideo.
     * @example
     * // Delete one YoutubeVideo
     * const YoutubeVideo = await prisma.youtubeVideo.delete({
     *   where: {
     *     // ... filter to delete one YoutubeVideo
     *   }
     * })
     * 
     */
    delete<T extends YoutubeVideoDeleteArgs>(args: SelectSubset<T, YoutubeVideoDeleteArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one YoutubeVideo.
     * @param {YoutubeVideoUpdateArgs} args - Arguments to update one YoutubeVideo.
     * @example
     * // Update one YoutubeVideo
     * const youtubeVideo = await prisma.youtubeVideo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends YoutubeVideoUpdateArgs>(args: SelectSubset<T, YoutubeVideoUpdateArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more YoutubeVideos.
     * @param {YoutubeVideoDeleteManyArgs} args - Arguments to filter YoutubeVideos to delete.
     * @example
     * // Delete a few YoutubeVideos
     * const { count } = await prisma.youtubeVideo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends YoutubeVideoDeleteManyArgs>(args?: SelectSubset<T, YoutubeVideoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YoutubeVideos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many YoutubeVideos
     * const youtubeVideo = await prisma.youtubeVideo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends YoutubeVideoUpdateManyArgs>(args: SelectSubset<T, YoutubeVideoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more YoutubeVideos and returns the data updated in the database.
     * @param {YoutubeVideoUpdateManyAndReturnArgs} args - Arguments to update many YoutubeVideos.
     * @example
     * // Update many YoutubeVideos
     * const youtubeVideo = await prisma.youtubeVideo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more YoutubeVideos and only return the `id`
     * const youtubeVideoWithIdOnly = await prisma.youtubeVideo.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends YoutubeVideoUpdateManyAndReturnArgs>(args: SelectSubset<T, YoutubeVideoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one YoutubeVideo.
     * @param {YoutubeVideoUpsertArgs} args - Arguments to update or create a YoutubeVideo.
     * @example
     * // Update or create a YoutubeVideo
     * const youtubeVideo = await prisma.youtubeVideo.upsert({
     *   create: {
     *     // ... data to create a YoutubeVideo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the YoutubeVideo we want to update
     *   }
     * })
     */
    upsert<T extends YoutubeVideoUpsertArgs>(args: SelectSubset<T, YoutubeVideoUpsertArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of YoutubeVideos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoCountArgs} args - Arguments to filter YoutubeVideos to count.
     * @example
     * // Count the number of YoutubeVideos
     * const count = await prisma.youtubeVideo.count({
     *   where: {
     *     // ... the filter for the YoutubeVideos we want to count
     *   }
     * })
    **/
    count<T extends YoutubeVideoCountArgs>(
      args?: Subset<T, YoutubeVideoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], YoutubeVideoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a YoutubeVideo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends YoutubeVideoAggregateArgs>(args: Subset<T, YoutubeVideoAggregateArgs>): Prisma.PrismaPromise<GetYoutubeVideoAggregateType<T>>

    /**
     * Group by YoutubeVideo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {YoutubeVideoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends YoutubeVideoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: YoutubeVideoGroupByArgs['orderBy'] }
        : { orderBy?: YoutubeVideoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, YoutubeVideoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetYoutubeVideoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the YoutubeVideo model
   */
  readonly fields: YoutubeVideoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for YoutubeVideo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__YoutubeVideoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    channel<T extends YoutubeChannelDefaultArgs<ExtArgs> = {}>(args?: Subset<T, YoutubeChannelDefaultArgs<ExtArgs>>): Prisma__YoutubeChannelClient<$Result.GetResult<Prisma.$YoutubeChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    jobExecutions<T extends YoutubeVideo$jobExecutionsArgs<ExtArgs> = {}>(args?: Subset<T, YoutubeVideo$jobExecutionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the YoutubeVideo model
   */
  interface YoutubeVideoFieldRefs {
    readonly id: FieldRef<"YoutubeVideo", 'String'>
    readonly youtubeVideoId: FieldRef<"YoutubeVideo", 'String'>
    readonly channelId: FieldRef<"YoutubeVideo", 'String'>
    readonly title: FieldRef<"YoutubeVideo", 'String'>
    readonly description: FieldRef<"YoutubeVideo", 'String'>
    readonly thumbnailUrl: FieldRef<"YoutubeVideo", 'String'>
    readonly publishedAt: FieldRef<"YoutubeVideo", 'DateTime'>
    readonly durationSeconds: FieldRef<"YoutubeVideo", 'Int'>
    readonly canonicalUrl: FieldRef<"YoutubeVideo", 'String'>
    readonly isLive: FieldRef<"YoutubeVideo", 'Boolean'>
    readonly isPremiere: FieldRef<"YoutubeVideo", 'Boolean'>
    readonly detectedAt: FieldRef<"YoutubeVideo", 'DateTime'>
    readonly analysisStatus: FieldRef<"YoutubeVideo", 'VideoAnalysisStatus'>
    readonly processingLifecycleStatus: FieldRef<"YoutubeVideo", 'ProcessingLifecycleStatus'>
    readonly analysisSummary: FieldRef<"YoutubeVideo", 'String'>
    readonly analysisTopicsJson: FieldRef<"YoutubeVideo", 'Json'>
    readonly analysisClassificationJson: FieldRef<"YoutubeVideo", 'Json'>
    readonly analysisRelevanceScore: FieldRef<"YoutubeVideo", 'Float'>
    readonly analysisSignalsJson: FieldRef<"YoutubeVideo", 'Json'>
    readonly analysisError: FieldRef<"YoutubeVideo", 'String'>
    readonly analyzedAt: FieldRef<"YoutubeVideo", 'DateTime'>
    readonly createdAt: FieldRef<"YoutubeVideo", 'DateTime'>
    readonly updatedAt: FieldRef<"YoutubeVideo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * YoutubeVideo findUnique
   */
  export type YoutubeVideoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeVideo to fetch.
     */
    where: YoutubeVideoWhereUniqueInput
  }

  /**
   * YoutubeVideo findUniqueOrThrow
   */
  export type YoutubeVideoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeVideo to fetch.
     */
    where: YoutubeVideoWhereUniqueInput
  }

  /**
   * YoutubeVideo findFirst
   */
  export type YoutubeVideoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeVideo to fetch.
     */
    where?: YoutubeVideoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeVideos to fetch.
     */
    orderBy?: YoutubeVideoOrderByWithRelationInput | YoutubeVideoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YoutubeVideos.
     */
    cursor?: YoutubeVideoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeVideos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeVideos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YoutubeVideos.
     */
    distinct?: YoutubeVideoScalarFieldEnum | YoutubeVideoScalarFieldEnum[]
  }

  /**
   * YoutubeVideo findFirstOrThrow
   */
  export type YoutubeVideoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeVideo to fetch.
     */
    where?: YoutubeVideoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeVideos to fetch.
     */
    orderBy?: YoutubeVideoOrderByWithRelationInput | YoutubeVideoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for YoutubeVideos.
     */
    cursor?: YoutubeVideoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeVideos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeVideos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of YoutubeVideos.
     */
    distinct?: YoutubeVideoScalarFieldEnum | YoutubeVideoScalarFieldEnum[]
  }

  /**
   * YoutubeVideo findMany
   */
  export type YoutubeVideoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * Filter, which YoutubeVideos to fetch.
     */
    where?: YoutubeVideoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of YoutubeVideos to fetch.
     */
    orderBy?: YoutubeVideoOrderByWithRelationInput | YoutubeVideoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing YoutubeVideos.
     */
    cursor?: YoutubeVideoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` YoutubeVideos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` YoutubeVideos.
     */
    skip?: number
    distinct?: YoutubeVideoScalarFieldEnum | YoutubeVideoScalarFieldEnum[]
  }

  /**
   * YoutubeVideo create
   */
  export type YoutubeVideoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * The data needed to create a YoutubeVideo.
     */
    data: XOR<YoutubeVideoCreateInput, YoutubeVideoUncheckedCreateInput>
  }

  /**
   * YoutubeVideo createMany
   */
  export type YoutubeVideoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many YoutubeVideos.
     */
    data: YoutubeVideoCreateManyInput | YoutubeVideoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * YoutubeVideo createManyAndReturn
   */
  export type YoutubeVideoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * The data used to create many YoutubeVideos.
     */
    data: YoutubeVideoCreateManyInput | YoutubeVideoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * YoutubeVideo update
   */
  export type YoutubeVideoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * The data needed to update a YoutubeVideo.
     */
    data: XOR<YoutubeVideoUpdateInput, YoutubeVideoUncheckedUpdateInput>
    /**
     * Choose, which YoutubeVideo to update.
     */
    where: YoutubeVideoWhereUniqueInput
  }

  /**
   * YoutubeVideo updateMany
   */
  export type YoutubeVideoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update YoutubeVideos.
     */
    data: XOR<YoutubeVideoUpdateManyMutationInput, YoutubeVideoUncheckedUpdateManyInput>
    /**
     * Filter which YoutubeVideos to update
     */
    where?: YoutubeVideoWhereInput
    /**
     * Limit how many YoutubeVideos to update.
     */
    limit?: number
  }

  /**
   * YoutubeVideo updateManyAndReturn
   */
  export type YoutubeVideoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * The data used to update YoutubeVideos.
     */
    data: XOR<YoutubeVideoUpdateManyMutationInput, YoutubeVideoUncheckedUpdateManyInput>
    /**
     * Filter which YoutubeVideos to update
     */
    where?: YoutubeVideoWhereInput
    /**
     * Limit how many YoutubeVideos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * YoutubeVideo upsert
   */
  export type YoutubeVideoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * The filter to search for the YoutubeVideo to update in case it exists.
     */
    where: YoutubeVideoWhereUniqueInput
    /**
     * In case the YoutubeVideo found by the `where` argument doesn't exist, create a new YoutubeVideo with this data.
     */
    create: XOR<YoutubeVideoCreateInput, YoutubeVideoUncheckedCreateInput>
    /**
     * In case the YoutubeVideo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<YoutubeVideoUpdateInput, YoutubeVideoUncheckedUpdateInput>
  }

  /**
   * YoutubeVideo delete
   */
  export type YoutubeVideoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    /**
     * Filter which YoutubeVideo to delete.
     */
    where: YoutubeVideoWhereUniqueInput
  }

  /**
   * YoutubeVideo deleteMany
   */
  export type YoutubeVideoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which YoutubeVideos to delete
     */
    where?: YoutubeVideoWhereInput
    /**
     * Limit how many YoutubeVideos to delete.
     */
    limit?: number
  }

  /**
   * YoutubeVideo.jobExecutions
   */
  export type YoutubeVideo$jobExecutionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    where?: JobExecutionWhereInput
    orderBy?: JobExecutionOrderByWithRelationInput | JobExecutionOrderByWithRelationInput[]
    cursor?: JobExecutionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: JobExecutionScalarFieldEnum | JobExecutionScalarFieldEnum[]
  }

  /**
   * YoutubeVideo without action
   */
  export type YoutubeVideoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
  }


  /**
   * Model WebhookEvent
   */

  export type AggregateWebhookEvent = {
    _count: WebhookEventCountAggregateOutputType | null
    _min: WebhookEventMinAggregateOutputType | null
    _max: WebhookEventMaxAggregateOutputType | null
  }

  export type WebhookEventMinAggregateOutputType = {
    id: string | null
    externalEventId: string | null
    eventFingerprint: string | null
    processingStatus: $Enums.WebhookProcessingStatus | null
    receivedAt: Date | null
    processedAt: Date | null
    errorMessage: string | null
    createdAt: Date | null
  }

  export type WebhookEventMaxAggregateOutputType = {
    id: string | null
    externalEventId: string | null
    eventFingerprint: string | null
    processingStatus: $Enums.WebhookProcessingStatus | null
    receivedAt: Date | null
    processedAt: Date | null
    errorMessage: string | null
    createdAt: Date | null
  }

  export type WebhookEventCountAggregateOutputType = {
    id: number
    externalEventId: number
    eventFingerprint: number
    payloadJson: number
    processingStatus: number
    receivedAt: number
    processedAt: number
    errorMessage: number
    createdAt: number
    _all: number
  }


  export type WebhookEventMinAggregateInputType = {
    id?: true
    externalEventId?: true
    eventFingerprint?: true
    processingStatus?: true
    receivedAt?: true
    processedAt?: true
    errorMessage?: true
    createdAt?: true
  }

  export type WebhookEventMaxAggregateInputType = {
    id?: true
    externalEventId?: true
    eventFingerprint?: true
    processingStatus?: true
    receivedAt?: true
    processedAt?: true
    errorMessage?: true
    createdAt?: true
  }

  export type WebhookEventCountAggregateInputType = {
    id?: true
    externalEventId?: true
    eventFingerprint?: true
    payloadJson?: true
    processingStatus?: true
    receivedAt?: true
    processedAt?: true
    errorMessage?: true
    createdAt?: true
    _all?: true
  }

  export type WebhookEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookEvent to aggregate.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WebhookEvents
    **/
    _count?: true | WebhookEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WebhookEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WebhookEventMaxAggregateInputType
  }

  export type GetWebhookEventAggregateType<T extends WebhookEventAggregateArgs> = {
        [P in keyof T & keyof AggregateWebhookEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWebhookEvent[P]>
      : GetScalarType<T[P], AggregateWebhookEvent[P]>
  }




  export type WebhookEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookEventWhereInput
    orderBy?: WebhookEventOrderByWithAggregationInput | WebhookEventOrderByWithAggregationInput[]
    by: WebhookEventScalarFieldEnum[] | WebhookEventScalarFieldEnum
    having?: WebhookEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WebhookEventCountAggregateInputType | true
    _min?: WebhookEventMinAggregateInputType
    _max?: WebhookEventMaxAggregateInputType
  }

  export type WebhookEventGroupByOutputType = {
    id: string
    externalEventId: string | null
    eventFingerprint: string
    payloadJson: JsonValue
    processingStatus: $Enums.WebhookProcessingStatus
    receivedAt: Date
    processedAt: Date | null
    errorMessage: string | null
    createdAt: Date
    _count: WebhookEventCountAggregateOutputType | null
    _min: WebhookEventMinAggregateOutputType | null
    _max: WebhookEventMaxAggregateOutputType | null
  }

  type GetWebhookEventGroupByPayload<T extends WebhookEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WebhookEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WebhookEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WebhookEventGroupByOutputType[P]>
            : GetScalarType<T[P], WebhookEventGroupByOutputType[P]>
        }
      >
    >


  export type WebhookEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalEventId?: boolean
    eventFingerprint?: boolean
    payloadJson?: boolean
    processingStatus?: boolean
    receivedAt?: boolean
    processedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalEventId?: boolean
    eventFingerprint?: boolean
    payloadJson?: boolean
    processingStatus?: boolean
    receivedAt?: boolean
    processedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalEventId?: boolean
    eventFingerprint?: boolean
    payloadJson?: boolean
    processingStatus?: boolean
    receivedAt?: boolean
    processedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectScalar = {
    id?: boolean
    externalEventId?: boolean
    eventFingerprint?: boolean
    payloadJson?: boolean
    processingStatus?: boolean
    receivedAt?: boolean
    processedAt?: boolean
    errorMessage?: boolean
    createdAt?: boolean
  }

  export type WebhookEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "externalEventId" | "eventFingerprint" | "payloadJson" | "processingStatus" | "receivedAt" | "processedAt" | "errorMessage" | "createdAt", ExtArgs["result"]["webhookEvent"]>

  export type $WebhookEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WebhookEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalEventId: string | null
      eventFingerprint: string
      payloadJson: Prisma.JsonValue
      processingStatus: $Enums.WebhookProcessingStatus
      receivedAt: Date
      processedAt: Date | null
      errorMessage: string | null
      createdAt: Date
    }, ExtArgs["result"]["webhookEvent"]>
    composites: {}
  }

  type WebhookEventGetPayload<S extends boolean | null | undefined | WebhookEventDefaultArgs> = $Result.GetResult<Prisma.$WebhookEventPayload, S>

  type WebhookEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WebhookEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WebhookEventCountAggregateInputType | true
    }

  export interface WebhookEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WebhookEvent'], meta: { name: 'WebhookEvent' } }
    /**
     * Find zero or one WebhookEvent that matches the filter.
     * @param {WebhookEventFindUniqueArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WebhookEventFindUniqueArgs>(args: SelectSubset<T, WebhookEventFindUniqueArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WebhookEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WebhookEventFindUniqueOrThrowArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WebhookEventFindUniqueOrThrowArgs>(args: SelectSubset<T, WebhookEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindFirstArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WebhookEventFindFirstArgs>(args?: SelectSubset<T, WebhookEventFindFirstArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindFirstOrThrowArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WebhookEventFindFirstOrThrowArgs>(args?: SelectSubset<T, WebhookEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WebhookEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WebhookEvents
     * const webhookEvents = await prisma.webhookEvent.findMany()
     * 
     * // Get first 10 WebhookEvents
     * const webhookEvents = await prisma.webhookEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WebhookEventFindManyArgs>(args?: SelectSubset<T, WebhookEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WebhookEvent.
     * @param {WebhookEventCreateArgs} args - Arguments to create a WebhookEvent.
     * @example
     * // Create one WebhookEvent
     * const WebhookEvent = await prisma.webhookEvent.create({
     *   data: {
     *     // ... data to create a WebhookEvent
     *   }
     * })
     * 
     */
    create<T extends WebhookEventCreateArgs>(args: SelectSubset<T, WebhookEventCreateArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WebhookEvents.
     * @param {WebhookEventCreateManyArgs} args - Arguments to create many WebhookEvents.
     * @example
     * // Create many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WebhookEventCreateManyArgs>(args?: SelectSubset<T, WebhookEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WebhookEvents and returns the data saved in the database.
     * @param {WebhookEventCreateManyAndReturnArgs} args - Arguments to create many WebhookEvents.
     * @example
     * // Create many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WebhookEvents and only return the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WebhookEventCreateManyAndReturnArgs>(args?: SelectSubset<T, WebhookEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WebhookEvent.
     * @param {WebhookEventDeleteArgs} args - Arguments to delete one WebhookEvent.
     * @example
     * // Delete one WebhookEvent
     * const WebhookEvent = await prisma.webhookEvent.delete({
     *   where: {
     *     // ... filter to delete one WebhookEvent
     *   }
     * })
     * 
     */
    delete<T extends WebhookEventDeleteArgs>(args: SelectSubset<T, WebhookEventDeleteArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WebhookEvent.
     * @param {WebhookEventUpdateArgs} args - Arguments to update one WebhookEvent.
     * @example
     * // Update one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WebhookEventUpdateArgs>(args: SelectSubset<T, WebhookEventUpdateArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WebhookEvents.
     * @param {WebhookEventDeleteManyArgs} args - Arguments to filter WebhookEvents to delete.
     * @example
     * // Delete a few WebhookEvents
     * const { count } = await prisma.webhookEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WebhookEventDeleteManyArgs>(args?: SelectSubset<T, WebhookEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WebhookEventUpdateManyArgs>(args: SelectSubset<T, WebhookEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookEvents and returns the data updated in the database.
     * @param {WebhookEventUpdateManyAndReturnArgs} args - Arguments to update many WebhookEvents.
     * @example
     * // Update many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WebhookEvents and only return the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WebhookEventUpdateManyAndReturnArgs>(args: SelectSubset<T, WebhookEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WebhookEvent.
     * @param {WebhookEventUpsertArgs} args - Arguments to update or create a WebhookEvent.
     * @example
     * // Update or create a WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.upsert({
     *   create: {
     *     // ... data to create a WebhookEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WebhookEvent we want to update
     *   }
     * })
     */
    upsert<T extends WebhookEventUpsertArgs>(args: SelectSubset<T, WebhookEventUpsertArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventCountArgs} args - Arguments to filter WebhookEvents to count.
     * @example
     * // Count the number of WebhookEvents
     * const count = await prisma.webhookEvent.count({
     *   where: {
     *     // ... the filter for the WebhookEvents we want to count
     *   }
     * })
    **/
    count<T extends WebhookEventCountArgs>(
      args?: Subset<T, WebhookEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WebhookEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WebhookEventAggregateArgs>(args: Subset<T, WebhookEventAggregateArgs>): Prisma.PrismaPromise<GetWebhookEventAggregateType<T>>

    /**
     * Group by WebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WebhookEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WebhookEventGroupByArgs['orderBy'] }
        : { orderBy?: WebhookEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WebhookEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWebhookEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WebhookEvent model
   */
  readonly fields: WebhookEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WebhookEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WebhookEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WebhookEvent model
   */
  interface WebhookEventFieldRefs {
    readonly id: FieldRef<"WebhookEvent", 'String'>
    readonly externalEventId: FieldRef<"WebhookEvent", 'String'>
    readonly eventFingerprint: FieldRef<"WebhookEvent", 'String'>
    readonly payloadJson: FieldRef<"WebhookEvent", 'Json'>
    readonly processingStatus: FieldRef<"WebhookEvent", 'WebhookProcessingStatus'>
    readonly receivedAt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly processedAt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly errorMessage: FieldRef<"WebhookEvent", 'String'>
    readonly createdAt: FieldRef<"WebhookEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WebhookEvent findUnique
   */
  export type WebhookEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent findUniqueOrThrow
   */
  export type WebhookEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent findFirst
   */
  export type WebhookEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent findFirstOrThrow
   */
  export type WebhookEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent findMany
   */
  export type WebhookEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvents to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent create
   */
  export type WebhookEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data needed to create a WebhookEvent.
     */
    data: XOR<WebhookEventCreateInput, WebhookEventUncheckedCreateInput>
  }

  /**
   * WebhookEvent createMany
   */
  export type WebhookEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WebhookEvents.
     */
    data: WebhookEventCreateManyInput | WebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookEvent createManyAndReturn
   */
  export type WebhookEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data used to create many WebhookEvents.
     */
    data: WebhookEventCreateManyInput | WebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookEvent update
   */
  export type WebhookEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data needed to update a WebhookEvent.
     */
    data: XOR<WebhookEventUpdateInput, WebhookEventUncheckedUpdateInput>
    /**
     * Choose, which WebhookEvent to update.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent updateMany
   */
  export type WebhookEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WebhookEvents.
     */
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WebhookEvents to update
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to update.
     */
    limit?: number
  }

  /**
   * WebhookEvent updateManyAndReturn
   */
  export type WebhookEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data used to update WebhookEvents.
     */
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WebhookEvents to update
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to update.
     */
    limit?: number
  }

  /**
   * WebhookEvent upsert
   */
  export type WebhookEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The filter to search for the WebhookEvent to update in case it exists.
     */
    where: WebhookEventWhereUniqueInput
    /**
     * In case the WebhookEvent found by the `where` argument doesn't exist, create a new WebhookEvent with this data.
     */
    create: XOR<WebhookEventCreateInput, WebhookEventUncheckedCreateInput>
    /**
     * In case the WebhookEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WebhookEventUpdateInput, WebhookEventUncheckedUpdateInput>
  }

  /**
   * WebhookEvent delete
   */
  export type WebhookEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter which WebhookEvent to delete.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent deleteMany
   */
  export type WebhookEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookEvents to delete
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to delete.
     */
    limit?: number
  }

  /**
   * WebhookEvent without action
   */
  export type WebhookEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
  }


  /**
   * Model JobExecution
   */

  export type AggregateJobExecution = {
    _count: JobExecutionCountAggregateOutputType | null
    _avg: JobExecutionAvgAggregateOutputType | null
    _sum: JobExecutionSumAggregateOutputType | null
    _min: JobExecutionMinAggregateOutputType | null
    _max: JobExecutionMaxAggregateOutputType | null
  }

  export type JobExecutionAvgAggregateOutputType = {
    attemptCount: number | null
  }

  export type JobExecutionSumAggregateOutputType = {
    attemptCount: number | null
  }

  export type JobExecutionMinAggregateOutputType = {
    id: string | null
    externalJobId: string | null
    jobType: $Enums.JobType | null
    videoId: string | null
    status: $Enums.JobExecutionStatus | null
    attemptCount: number | null
    traceId: string | null
    errorMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
    finishedAt: Date | null
  }

  export type JobExecutionMaxAggregateOutputType = {
    id: string | null
    externalJobId: string | null
    jobType: $Enums.JobType | null
    videoId: string | null
    status: $Enums.JobExecutionStatus | null
    attemptCount: number | null
    traceId: string | null
    errorMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
    finishedAt: Date | null
  }

  export type JobExecutionCountAggregateOutputType = {
    id: number
    externalJobId: number
    jobType: number
    videoId: number
    status: number
    attemptCount: number
    traceId: number
    errorMessage: number
    createdAt: number
    updatedAt: number
    finishedAt: number
    _all: number
  }


  export type JobExecutionAvgAggregateInputType = {
    attemptCount?: true
  }

  export type JobExecutionSumAggregateInputType = {
    attemptCount?: true
  }

  export type JobExecutionMinAggregateInputType = {
    id?: true
    externalJobId?: true
    jobType?: true
    videoId?: true
    status?: true
    attemptCount?: true
    traceId?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
    finishedAt?: true
  }

  export type JobExecutionMaxAggregateInputType = {
    id?: true
    externalJobId?: true
    jobType?: true
    videoId?: true
    status?: true
    attemptCount?: true
    traceId?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
    finishedAt?: true
  }

  export type JobExecutionCountAggregateInputType = {
    id?: true
    externalJobId?: true
    jobType?: true
    videoId?: true
    status?: true
    attemptCount?: true
    traceId?: true
    errorMessage?: true
    createdAt?: true
    updatedAt?: true
    finishedAt?: true
    _all?: true
  }

  export type JobExecutionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobExecution to aggregate.
     */
    where?: JobExecutionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobExecutions to fetch.
     */
    orderBy?: JobExecutionOrderByWithRelationInput | JobExecutionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JobExecutionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobExecutions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobExecutions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned JobExecutions
    **/
    _count?: true | JobExecutionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: JobExecutionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: JobExecutionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JobExecutionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JobExecutionMaxAggregateInputType
  }

  export type GetJobExecutionAggregateType<T extends JobExecutionAggregateArgs> = {
        [P in keyof T & keyof AggregateJobExecution]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJobExecution[P]>
      : GetScalarType<T[P], AggregateJobExecution[P]>
  }




  export type JobExecutionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobExecutionWhereInput
    orderBy?: JobExecutionOrderByWithAggregationInput | JobExecutionOrderByWithAggregationInput[]
    by: JobExecutionScalarFieldEnum[] | JobExecutionScalarFieldEnum
    having?: JobExecutionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JobExecutionCountAggregateInputType | true
    _avg?: JobExecutionAvgAggregateInputType
    _sum?: JobExecutionSumAggregateInputType
    _min?: JobExecutionMinAggregateInputType
    _max?: JobExecutionMaxAggregateInputType
  }

  export type JobExecutionGroupByOutputType = {
    id: string
    externalJobId: string
    jobType: $Enums.JobType
    videoId: string | null
    status: $Enums.JobExecutionStatus
    attemptCount: number
    traceId: string
    errorMessage: string | null
    createdAt: Date
    updatedAt: Date
    finishedAt: Date | null
    _count: JobExecutionCountAggregateOutputType | null
    _avg: JobExecutionAvgAggregateOutputType | null
    _sum: JobExecutionSumAggregateOutputType | null
    _min: JobExecutionMinAggregateOutputType | null
    _max: JobExecutionMaxAggregateOutputType | null
  }

  type GetJobExecutionGroupByPayload<T extends JobExecutionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JobExecutionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JobExecutionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JobExecutionGroupByOutputType[P]>
            : GetScalarType<T[P], JobExecutionGroupByOutputType[P]>
        }
      >
    >


  export type JobExecutionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalJobId?: boolean
    jobType?: boolean
    videoId?: boolean
    status?: boolean
    attemptCount?: boolean
    traceId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    finishedAt?: boolean
    video?: boolean | JobExecution$videoArgs<ExtArgs>
  }, ExtArgs["result"]["jobExecution"]>

  export type JobExecutionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalJobId?: boolean
    jobType?: boolean
    videoId?: boolean
    status?: boolean
    attemptCount?: boolean
    traceId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    finishedAt?: boolean
    video?: boolean | JobExecution$videoArgs<ExtArgs>
  }, ExtArgs["result"]["jobExecution"]>

  export type JobExecutionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalJobId?: boolean
    jobType?: boolean
    videoId?: boolean
    status?: boolean
    attemptCount?: boolean
    traceId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    finishedAt?: boolean
    video?: boolean | JobExecution$videoArgs<ExtArgs>
  }, ExtArgs["result"]["jobExecution"]>

  export type JobExecutionSelectScalar = {
    id?: boolean
    externalJobId?: boolean
    jobType?: boolean
    videoId?: boolean
    status?: boolean
    attemptCount?: boolean
    traceId?: boolean
    errorMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    finishedAt?: boolean
  }

  export type JobExecutionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "externalJobId" | "jobType" | "videoId" | "status" | "attemptCount" | "traceId" | "errorMessage" | "createdAt" | "updatedAt" | "finishedAt", ExtArgs["result"]["jobExecution"]>
  export type JobExecutionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    video?: boolean | JobExecution$videoArgs<ExtArgs>
  }
  export type JobExecutionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    video?: boolean | JobExecution$videoArgs<ExtArgs>
  }
  export type JobExecutionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    video?: boolean | JobExecution$videoArgs<ExtArgs>
  }

  export type $JobExecutionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "JobExecution"
    objects: {
      video: Prisma.$YoutubeVideoPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalJobId: string
      jobType: $Enums.JobType
      videoId: string | null
      status: $Enums.JobExecutionStatus
      attemptCount: number
      traceId: string
      errorMessage: string | null
      createdAt: Date
      updatedAt: Date
      finishedAt: Date | null
    }, ExtArgs["result"]["jobExecution"]>
    composites: {}
  }

  type JobExecutionGetPayload<S extends boolean | null | undefined | JobExecutionDefaultArgs> = $Result.GetResult<Prisma.$JobExecutionPayload, S>

  type JobExecutionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JobExecutionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JobExecutionCountAggregateInputType | true
    }

  export interface JobExecutionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['JobExecution'], meta: { name: 'JobExecution' } }
    /**
     * Find zero or one JobExecution that matches the filter.
     * @param {JobExecutionFindUniqueArgs} args - Arguments to find a JobExecution
     * @example
     * // Get one JobExecution
     * const jobExecution = await prisma.jobExecution.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JobExecutionFindUniqueArgs>(args: SelectSubset<T, JobExecutionFindUniqueArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one JobExecution that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JobExecutionFindUniqueOrThrowArgs} args - Arguments to find a JobExecution
     * @example
     * // Get one JobExecution
     * const jobExecution = await prisma.jobExecution.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JobExecutionFindUniqueOrThrowArgs>(args: SelectSubset<T, JobExecutionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobExecution that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionFindFirstArgs} args - Arguments to find a JobExecution
     * @example
     * // Get one JobExecution
     * const jobExecution = await prisma.jobExecution.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JobExecutionFindFirstArgs>(args?: SelectSubset<T, JobExecutionFindFirstArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobExecution that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionFindFirstOrThrowArgs} args - Arguments to find a JobExecution
     * @example
     * // Get one JobExecution
     * const jobExecution = await prisma.jobExecution.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JobExecutionFindFirstOrThrowArgs>(args?: SelectSubset<T, JobExecutionFindFirstOrThrowArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more JobExecutions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all JobExecutions
     * const jobExecutions = await prisma.jobExecution.findMany()
     * 
     * // Get first 10 JobExecutions
     * const jobExecutions = await prisma.jobExecution.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jobExecutionWithIdOnly = await prisma.jobExecution.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JobExecutionFindManyArgs>(args?: SelectSubset<T, JobExecutionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a JobExecution.
     * @param {JobExecutionCreateArgs} args - Arguments to create a JobExecution.
     * @example
     * // Create one JobExecution
     * const JobExecution = await prisma.jobExecution.create({
     *   data: {
     *     // ... data to create a JobExecution
     *   }
     * })
     * 
     */
    create<T extends JobExecutionCreateArgs>(args: SelectSubset<T, JobExecutionCreateArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many JobExecutions.
     * @param {JobExecutionCreateManyArgs} args - Arguments to create many JobExecutions.
     * @example
     * // Create many JobExecutions
     * const jobExecution = await prisma.jobExecution.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JobExecutionCreateManyArgs>(args?: SelectSubset<T, JobExecutionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many JobExecutions and returns the data saved in the database.
     * @param {JobExecutionCreateManyAndReturnArgs} args - Arguments to create many JobExecutions.
     * @example
     * // Create many JobExecutions
     * const jobExecution = await prisma.jobExecution.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many JobExecutions and only return the `id`
     * const jobExecutionWithIdOnly = await prisma.jobExecution.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JobExecutionCreateManyAndReturnArgs>(args?: SelectSubset<T, JobExecutionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a JobExecution.
     * @param {JobExecutionDeleteArgs} args - Arguments to delete one JobExecution.
     * @example
     * // Delete one JobExecution
     * const JobExecution = await prisma.jobExecution.delete({
     *   where: {
     *     // ... filter to delete one JobExecution
     *   }
     * })
     * 
     */
    delete<T extends JobExecutionDeleteArgs>(args: SelectSubset<T, JobExecutionDeleteArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one JobExecution.
     * @param {JobExecutionUpdateArgs} args - Arguments to update one JobExecution.
     * @example
     * // Update one JobExecution
     * const jobExecution = await prisma.jobExecution.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JobExecutionUpdateArgs>(args: SelectSubset<T, JobExecutionUpdateArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more JobExecutions.
     * @param {JobExecutionDeleteManyArgs} args - Arguments to filter JobExecutions to delete.
     * @example
     * // Delete a few JobExecutions
     * const { count } = await prisma.jobExecution.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JobExecutionDeleteManyArgs>(args?: SelectSubset<T, JobExecutionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobExecutions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many JobExecutions
     * const jobExecution = await prisma.jobExecution.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JobExecutionUpdateManyArgs>(args: SelectSubset<T, JobExecutionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobExecutions and returns the data updated in the database.
     * @param {JobExecutionUpdateManyAndReturnArgs} args - Arguments to update many JobExecutions.
     * @example
     * // Update many JobExecutions
     * const jobExecution = await prisma.jobExecution.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more JobExecutions and only return the `id`
     * const jobExecutionWithIdOnly = await prisma.jobExecution.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends JobExecutionUpdateManyAndReturnArgs>(args: SelectSubset<T, JobExecutionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one JobExecution.
     * @param {JobExecutionUpsertArgs} args - Arguments to update or create a JobExecution.
     * @example
     * // Update or create a JobExecution
     * const jobExecution = await prisma.jobExecution.upsert({
     *   create: {
     *     // ... data to create a JobExecution
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the JobExecution we want to update
     *   }
     * })
     */
    upsert<T extends JobExecutionUpsertArgs>(args: SelectSubset<T, JobExecutionUpsertArgs<ExtArgs>>): Prisma__JobExecutionClient<$Result.GetResult<Prisma.$JobExecutionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of JobExecutions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionCountArgs} args - Arguments to filter JobExecutions to count.
     * @example
     * // Count the number of JobExecutions
     * const count = await prisma.jobExecution.count({
     *   where: {
     *     // ... the filter for the JobExecutions we want to count
     *   }
     * })
    **/
    count<T extends JobExecutionCountArgs>(
      args?: Subset<T, JobExecutionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JobExecutionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a JobExecution.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends JobExecutionAggregateArgs>(args: Subset<T, JobExecutionAggregateArgs>): Prisma.PrismaPromise<GetJobExecutionAggregateType<T>>

    /**
     * Group by JobExecution.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobExecutionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends JobExecutionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JobExecutionGroupByArgs['orderBy'] }
        : { orderBy?: JobExecutionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, JobExecutionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJobExecutionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the JobExecution model
   */
  readonly fields: JobExecutionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for JobExecution.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JobExecutionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    video<T extends JobExecution$videoArgs<ExtArgs> = {}>(args?: Subset<T, JobExecution$videoArgs<ExtArgs>>): Prisma__YoutubeVideoClient<$Result.GetResult<Prisma.$YoutubeVideoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the JobExecution model
   */
  interface JobExecutionFieldRefs {
    readonly id: FieldRef<"JobExecution", 'String'>
    readonly externalJobId: FieldRef<"JobExecution", 'String'>
    readonly jobType: FieldRef<"JobExecution", 'JobType'>
    readonly videoId: FieldRef<"JobExecution", 'String'>
    readonly status: FieldRef<"JobExecution", 'JobExecutionStatus'>
    readonly attemptCount: FieldRef<"JobExecution", 'Int'>
    readonly traceId: FieldRef<"JobExecution", 'String'>
    readonly errorMessage: FieldRef<"JobExecution", 'String'>
    readonly createdAt: FieldRef<"JobExecution", 'DateTime'>
    readonly updatedAt: FieldRef<"JobExecution", 'DateTime'>
    readonly finishedAt: FieldRef<"JobExecution", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * JobExecution findUnique
   */
  export type JobExecutionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * Filter, which JobExecution to fetch.
     */
    where: JobExecutionWhereUniqueInput
  }

  /**
   * JobExecution findUniqueOrThrow
   */
  export type JobExecutionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * Filter, which JobExecution to fetch.
     */
    where: JobExecutionWhereUniqueInput
  }

  /**
   * JobExecution findFirst
   */
  export type JobExecutionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * Filter, which JobExecution to fetch.
     */
    where?: JobExecutionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobExecutions to fetch.
     */
    orderBy?: JobExecutionOrderByWithRelationInput | JobExecutionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobExecutions.
     */
    cursor?: JobExecutionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobExecutions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobExecutions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobExecutions.
     */
    distinct?: JobExecutionScalarFieldEnum | JobExecutionScalarFieldEnum[]
  }

  /**
   * JobExecution findFirstOrThrow
   */
  export type JobExecutionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * Filter, which JobExecution to fetch.
     */
    where?: JobExecutionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobExecutions to fetch.
     */
    orderBy?: JobExecutionOrderByWithRelationInput | JobExecutionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobExecutions.
     */
    cursor?: JobExecutionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobExecutions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobExecutions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobExecutions.
     */
    distinct?: JobExecutionScalarFieldEnum | JobExecutionScalarFieldEnum[]
  }

  /**
   * JobExecution findMany
   */
  export type JobExecutionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * Filter, which JobExecutions to fetch.
     */
    where?: JobExecutionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobExecutions to fetch.
     */
    orderBy?: JobExecutionOrderByWithRelationInput | JobExecutionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing JobExecutions.
     */
    cursor?: JobExecutionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobExecutions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobExecutions.
     */
    skip?: number
    distinct?: JobExecutionScalarFieldEnum | JobExecutionScalarFieldEnum[]
  }

  /**
   * JobExecution create
   */
  export type JobExecutionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * The data needed to create a JobExecution.
     */
    data: XOR<JobExecutionCreateInput, JobExecutionUncheckedCreateInput>
  }

  /**
   * JobExecution createMany
   */
  export type JobExecutionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many JobExecutions.
     */
    data: JobExecutionCreateManyInput | JobExecutionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobExecution createManyAndReturn
   */
  export type JobExecutionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * The data used to create many JobExecutions.
     */
    data: JobExecutionCreateManyInput | JobExecutionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * JobExecution update
   */
  export type JobExecutionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * The data needed to update a JobExecution.
     */
    data: XOR<JobExecutionUpdateInput, JobExecutionUncheckedUpdateInput>
    /**
     * Choose, which JobExecution to update.
     */
    where: JobExecutionWhereUniqueInput
  }

  /**
   * JobExecution updateMany
   */
  export type JobExecutionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update JobExecutions.
     */
    data: XOR<JobExecutionUpdateManyMutationInput, JobExecutionUncheckedUpdateManyInput>
    /**
     * Filter which JobExecutions to update
     */
    where?: JobExecutionWhereInput
    /**
     * Limit how many JobExecutions to update.
     */
    limit?: number
  }

  /**
   * JobExecution updateManyAndReturn
   */
  export type JobExecutionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * The data used to update JobExecutions.
     */
    data: XOR<JobExecutionUpdateManyMutationInput, JobExecutionUncheckedUpdateManyInput>
    /**
     * Filter which JobExecutions to update
     */
    where?: JobExecutionWhereInput
    /**
     * Limit how many JobExecutions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * JobExecution upsert
   */
  export type JobExecutionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * The filter to search for the JobExecution to update in case it exists.
     */
    where: JobExecutionWhereUniqueInput
    /**
     * In case the JobExecution found by the `where` argument doesn't exist, create a new JobExecution with this data.
     */
    create: XOR<JobExecutionCreateInput, JobExecutionUncheckedCreateInput>
    /**
     * In case the JobExecution was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JobExecutionUpdateInput, JobExecutionUncheckedUpdateInput>
  }

  /**
   * JobExecution delete
   */
  export type JobExecutionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
    /**
     * Filter which JobExecution to delete.
     */
    where: JobExecutionWhereUniqueInput
  }

  /**
   * JobExecution deleteMany
   */
  export type JobExecutionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobExecutions to delete
     */
    where?: JobExecutionWhereInput
    /**
     * Limit how many JobExecutions to delete.
     */
    limit?: number
  }

  /**
   * JobExecution.video
   */
  export type JobExecution$videoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the YoutubeVideo
     */
    select?: YoutubeVideoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the YoutubeVideo
     */
    omit?: YoutubeVideoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: YoutubeVideoInclude<ExtArgs> | null
    where?: YoutubeVideoWhereInput
  }

  /**
   * JobExecution without action
   */
  export type JobExecutionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobExecution
     */
    select?: JobExecutionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobExecution
     */
    omit?: JobExecutionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: JobExecutionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    name: 'name',
    avatarUrl: 'avatarUrl',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const OAuthAccountScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    provider: 'provider',
    providerAccountId: 'providerAccountId',
    accessTokenEncrypted: 'accessTokenEncrypted',
    refreshTokenEncrypted: 'refreshTokenEncrypted',
    tokenExpiresAt: 'tokenExpiresAt',
    scope: 'scope',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OAuthAccountScalarFieldEnum = (typeof OAuthAccountScalarFieldEnum)[keyof typeof OAuthAccountScalarFieldEnum]


  export const YoutubeChannelScalarFieldEnum: {
    id: 'id',
    youtubeChannelId: 'youtubeChannelId',
    title: 'title',
    handle: 'handle',
    isActive: 'isActive',
    lastSyncedAt: 'lastSyncedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type YoutubeChannelScalarFieldEnum = (typeof YoutubeChannelScalarFieldEnum)[keyof typeof YoutubeChannelScalarFieldEnum]


  export const YoutubeChannelSubscriptionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    channelId: 'channelId',
    subscriptionStatus: 'subscriptionStatus',
    subscribedAt: 'subscribedAt',
    lastSeenAt: 'lastSeenAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type YoutubeChannelSubscriptionScalarFieldEnum = (typeof YoutubeChannelSubscriptionScalarFieldEnum)[keyof typeof YoutubeChannelSubscriptionScalarFieldEnum]


  export const YoutubeVideoScalarFieldEnum: {
    id: 'id',
    youtubeVideoId: 'youtubeVideoId',
    channelId: 'channelId',
    title: 'title',
    description: 'description',
    thumbnailUrl: 'thumbnailUrl',
    publishedAt: 'publishedAt',
    durationSeconds: 'durationSeconds',
    canonicalUrl: 'canonicalUrl',
    isLive: 'isLive',
    isPremiere: 'isPremiere',
    detectedAt: 'detectedAt',
    analysisStatus: 'analysisStatus',
    processingLifecycleStatus: 'processingLifecycleStatus',
    analysisSummary: 'analysisSummary',
    analysisTopicsJson: 'analysisTopicsJson',
    analysisClassificationJson: 'analysisClassificationJson',
    analysisRelevanceScore: 'analysisRelevanceScore',
    analysisSignalsJson: 'analysisSignalsJson',
    analysisError: 'analysisError',
    analyzedAt: 'analyzedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type YoutubeVideoScalarFieldEnum = (typeof YoutubeVideoScalarFieldEnum)[keyof typeof YoutubeVideoScalarFieldEnum]


  export const WebhookEventScalarFieldEnum: {
    id: 'id',
    externalEventId: 'externalEventId',
    eventFingerprint: 'eventFingerprint',
    payloadJson: 'payloadJson',
    processingStatus: 'processingStatus',
    receivedAt: 'receivedAt',
    processedAt: 'processedAt',
    errorMessage: 'errorMessage',
    createdAt: 'createdAt'
  };

  export type WebhookEventScalarFieldEnum = (typeof WebhookEventScalarFieldEnum)[keyof typeof WebhookEventScalarFieldEnum]


  export const JobExecutionScalarFieldEnum: {
    id: 'id',
    externalJobId: 'externalJobId',
    jobType: 'jobType',
    videoId: 'videoId',
    status: 'status',
    attemptCount: 'attemptCount',
    traceId: 'traceId',
    errorMessage: 'errorMessage',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    finishedAt: 'finishedAt'
  };

  export type JobExecutionScalarFieldEnum = (typeof JobExecutionScalarFieldEnum)[keyof typeof JobExecutionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'OAuthProvider'
   */
  export type EnumOAuthProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OAuthProvider'>
    


  /**
   * Reference to a field of type 'OAuthProvider[]'
   */
  export type ListEnumOAuthProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OAuthProvider[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus'
   */
  export type EnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus[]'
   */
  export type ListEnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'VideoAnalysisStatus'
   */
  export type EnumVideoAnalysisStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VideoAnalysisStatus'>
    


  /**
   * Reference to a field of type 'VideoAnalysisStatus[]'
   */
  export type ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'VideoAnalysisStatus[]'>
    


  /**
   * Reference to a field of type 'ProcessingLifecycleStatus'
   */
  export type EnumProcessingLifecycleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProcessingLifecycleStatus'>
    


  /**
   * Reference to a field of type 'ProcessingLifecycleStatus[]'
   */
  export type ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProcessingLifecycleStatus[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'WebhookProcessingStatus'
   */
  export type EnumWebhookProcessingStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookProcessingStatus'>
    


  /**
   * Reference to a field of type 'WebhookProcessingStatus[]'
   */
  export type ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookProcessingStatus[]'>
    


  /**
   * Reference to a field of type 'JobType'
   */
  export type EnumJobTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobType'>
    


  /**
   * Reference to a field of type 'JobType[]'
   */
  export type ListEnumJobTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobType[]'>
    


  /**
   * Reference to a field of type 'JobExecutionStatus'
   */
  export type EnumJobExecutionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobExecutionStatus'>
    


  /**
   * Reference to a field of type 'JobExecutionStatus[]'
   */
  export type ListEnumJobExecutionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobExecutionStatus[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    oauthAccounts?: OAuthAccountListRelationFilter
    subscriptions?: YoutubeChannelSubscriptionListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    oauthAccounts?: OAuthAccountOrderByRelationAggregateInput
    subscriptions?: YoutubeChannelSubscriptionOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    oauthAccounts?: OAuthAccountListRelationFilter
    subscriptions?: YoutubeChannelSubscriptionListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type OAuthAccountWhereInput = {
    AND?: OAuthAccountWhereInput | OAuthAccountWhereInput[]
    OR?: OAuthAccountWhereInput[]
    NOT?: OAuthAccountWhereInput | OAuthAccountWhereInput[]
    id?: StringFilter<"OAuthAccount"> | string
    userId?: StringFilter<"OAuthAccount"> | string
    provider?: EnumOAuthProviderFilter<"OAuthAccount"> | $Enums.OAuthProvider
    providerAccountId?: StringFilter<"OAuthAccount"> | string
    accessTokenEncrypted?: StringFilter<"OAuthAccount"> | string
    refreshTokenEncrypted?: StringFilter<"OAuthAccount"> | string
    tokenExpiresAt?: DateTimeNullableFilter<"OAuthAccount"> | Date | string | null
    scope?: StringFilter<"OAuthAccount"> | string
    createdAt?: DateTimeFilter<"OAuthAccount"> | Date | string
    updatedAt?: DateTimeFilter<"OAuthAccount"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type OAuthAccountOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    accessTokenEncrypted?: SortOrder
    refreshTokenEncrypted?: SortOrder
    tokenExpiresAt?: SortOrderInput | SortOrder
    scope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type OAuthAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    provider_providerAccountId?: OAuthAccountProviderProviderAccountIdCompoundUniqueInput
    AND?: OAuthAccountWhereInput | OAuthAccountWhereInput[]
    OR?: OAuthAccountWhereInput[]
    NOT?: OAuthAccountWhereInput | OAuthAccountWhereInput[]
    userId?: StringFilter<"OAuthAccount"> | string
    provider?: EnumOAuthProviderFilter<"OAuthAccount"> | $Enums.OAuthProvider
    providerAccountId?: StringFilter<"OAuthAccount"> | string
    accessTokenEncrypted?: StringFilter<"OAuthAccount"> | string
    refreshTokenEncrypted?: StringFilter<"OAuthAccount"> | string
    tokenExpiresAt?: DateTimeNullableFilter<"OAuthAccount"> | Date | string | null
    scope?: StringFilter<"OAuthAccount"> | string
    createdAt?: DateTimeFilter<"OAuthAccount"> | Date | string
    updatedAt?: DateTimeFilter<"OAuthAccount"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "provider_providerAccountId">

  export type OAuthAccountOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    accessTokenEncrypted?: SortOrder
    refreshTokenEncrypted?: SortOrder
    tokenExpiresAt?: SortOrderInput | SortOrder
    scope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OAuthAccountCountOrderByAggregateInput
    _max?: OAuthAccountMaxOrderByAggregateInput
    _min?: OAuthAccountMinOrderByAggregateInput
  }

  export type OAuthAccountScalarWhereWithAggregatesInput = {
    AND?: OAuthAccountScalarWhereWithAggregatesInput | OAuthAccountScalarWhereWithAggregatesInput[]
    OR?: OAuthAccountScalarWhereWithAggregatesInput[]
    NOT?: OAuthAccountScalarWhereWithAggregatesInput | OAuthAccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OAuthAccount"> | string
    userId?: StringWithAggregatesFilter<"OAuthAccount"> | string
    provider?: EnumOAuthProviderWithAggregatesFilter<"OAuthAccount"> | $Enums.OAuthProvider
    providerAccountId?: StringWithAggregatesFilter<"OAuthAccount"> | string
    accessTokenEncrypted?: StringWithAggregatesFilter<"OAuthAccount"> | string
    refreshTokenEncrypted?: StringWithAggregatesFilter<"OAuthAccount"> | string
    tokenExpiresAt?: DateTimeNullableWithAggregatesFilter<"OAuthAccount"> | Date | string | null
    scope?: StringWithAggregatesFilter<"OAuthAccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"OAuthAccount"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OAuthAccount"> | Date | string
  }

  export type YoutubeChannelWhereInput = {
    AND?: YoutubeChannelWhereInput | YoutubeChannelWhereInput[]
    OR?: YoutubeChannelWhereInput[]
    NOT?: YoutubeChannelWhereInput | YoutubeChannelWhereInput[]
    id?: StringFilter<"YoutubeChannel"> | string
    youtubeChannelId?: StringFilter<"YoutubeChannel"> | string
    title?: StringFilter<"YoutubeChannel"> | string
    handle?: StringNullableFilter<"YoutubeChannel"> | string | null
    isActive?: BoolFilter<"YoutubeChannel"> | boolean
    lastSyncedAt?: DateTimeNullableFilter<"YoutubeChannel"> | Date | string | null
    createdAt?: DateTimeFilter<"YoutubeChannel"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeChannel"> | Date | string
    subscriptions?: YoutubeChannelSubscriptionListRelationFilter
    videos?: YoutubeVideoListRelationFilter
  }

  export type YoutubeChannelOrderByWithRelationInput = {
    id?: SortOrder
    youtubeChannelId?: SortOrder
    title?: SortOrder
    handle?: SortOrderInput | SortOrder
    isActive?: SortOrder
    lastSyncedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    subscriptions?: YoutubeChannelSubscriptionOrderByRelationAggregateInput
    videos?: YoutubeVideoOrderByRelationAggregateInput
  }

  export type YoutubeChannelWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    youtubeChannelId?: string
    AND?: YoutubeChannelWhereInput | YoutubeChannelWhereInput[]
    OR?: YoutubeChannelWhereInput[]
    NOT?: YoutubeChannelWhereInput | YoutubeChannelWhereInput[]
    title?: StringFilter<"YoutubeChannel"> | string
    handle?: StringNullableFilter<"YoutubeChannel"> | string | null
    isActive?: BoolFilter<"YoutubeChannel"> | boolean
    lastSyncedAt?: DateTimeNullableFilter<"YoutubeChannel"> | Date | string | null
    createdAt?: DateTimeFilter<"YoutubeChannel"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeChannel"> | Date | string
    subscriptions?: YoutubeChannelSubscriptionListRelationFilter
    videos?: YoutubeVideoListRelationFilter
  }, "id" | "youtubeChannelId">

  export type YoutubeChannelOrderByWithAggregationInput = {
    id?: SortOrder
    youtubeChannelId?: SortOrder
    title?: SortOrder
    handle?: SortOrderInput | SortOrder
    isActive?: SortOrder
    lastSyncedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: YoutubeChannelCountOrderByAggregateInput
    _max?: YoutubeChannelMaxOrderByAggregateInput
    _min?: YoutubeChannelMinOrderByAggregateInput
  }

  export type YoutubeChannelScalarWhereWithAggregatesInput = {
    AND?: YoutubeChannelScalarWhereWithAggregatesInput | YoutubeChannelScalarWhereWithAggregatesInput[]
    OR?: YoutubeChannelScalarWhereWithAggregatesInput[]
    NOT?: YoutubeChannelScalarWhereWithAggregatesInput | YoutubeChannelScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"YoutubeChannel"> | string
    youtubeChannelId?: StringWithAggregatesFilter<"YoutubeChannel"> | string
    title?: StringWithAggregatesFilter<"YoutubeChannel"> | string
    handle?: StringNullableWithAggregatesFilter<"YoutubeChannel"> | string | null
    isActive?: BoolWithAggregatesFilter<"YoutubeChannel"> | boolean
    lastSyncedAt?: DateTimeNullableWithAggregatesFilter<"YoutubeChannel"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"YoutubeChannel"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"YoutubeChannel"> | Date | string
  }

  export type YoutubeChannelSubscriptionWhereInput = {
    AND?: YoutubeChannelSubscriptionWhereInput | YoutubeChannelSubscriptionWhereInput[]
    OR?: YoutubeChannelSubscriptionWhereInput[]
    NOT?: YoutubeChannelSubscriptionWhereInput | YoutubeChannelSubscriptionWhereInput[]
    id?: StringFilter<"YoutubeChannelSubscription"> | string
    userId?: StringFilter<"YoutubeChannelSubscription"> | string
    channelId?: StringFilter<"YoutubeChannelSubscription"> | string
    subscriptionStatus?: EnumSubscriptionStatusFilter<"YoutubeChannelSubscription"> | $Enums.SubscriptionStatus
    subscribedAt?: DateTimeNullableFilter<"YoutubeChannelSubscription"> | Date | string | null
    lastSeenAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    createdAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    channel?: XOR<YoutubeChannelScalarRelationFilter, YoutubeChannelWhereInput>
  }

  export type YoutubeChannelSubscriptionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    channelId?: SortOrder
    subscriptionStatus?: SortOrder
    subscribedAt?: SortOrderInput | SortOrder
    lastSeenAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    channel?: YoutubeChannelOrderByWithRelationInput
  }

  export type YoutubeChannelSubscriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_channelId?: YoutubeChannelSubscriptionUserIdChannelIdCompoundUniqueInput
    AND?: YoutubeChannelSubscriptionWhereInput | YoutubeChannelSubscriptionWhereInput[]
    OR?: YoutubeChannelSubscriptionWhereInput[]
    NOT?: YoutubeChannelSubscriptionWhereInput | YoutubeChannelSubscriptionWhereInput[]
    userId?: StringFilter<"YoutubeChannelSubscription"> | string
    channelId?: StringFilter<"YoutubeChannelSubscription"> | string
    subscriptionStatus?: EnumSubscriptionStatusFilter<"YoutubeChannelSubscription"> | $Enums.SubscriptionStatus
    subscribedAt?: DateTimeNullableFilter<"YoutubeChannelSubscription"> | Date | string | null
    lastSeenAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    createdAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    channel?: XOR<YoutubeChannelScalarRelationFilter, YoutubeChannelWhereInput>
  }, "id" | "userId_channelId">

  export type YoutubeChannelSubscriptionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    channelId?: SortOrder
    subscriptionStatus?: SortOrder
    subscribedAt?: SortOrderInput | SortOrder
    lastSeenAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: YoutubeChannelSubscriptionCountOrderByAggregateInput
    _max?: YoutubeChannelSubscriptionMaxOrderByAggregateInput
    _min?: YoutubeChannelSubscriptionMinOrderByAggregateInput
  }

  export type YoutubeChannelSubscriptionScalarWhereWithAggregatesInput = {
    AND?: YoutubeChannelSubscriptionScalarWhereWithAggregatesInput | YoutubeChannelSubscriptionScalarWhereWithAggregatesInput[]
    OR?: YoutubeChannelSubscriptionScalarWhereWithAggregatesInput[]
    NOT?: YoutubeChannelSubscriptionScalarWhereWithAggregatesInput | YoutubeChannelSubscriptionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"YoutubeChannelSubscription"> | string
    userId?: StringWithAggregatesFilter<"YoutubeChannelSubscription"> | string
    channelId?: StringWithAggregatesFilter<"YoutubeChannelSubscription"> | string
    subscriptionStatus?: EnumSubscriptionStatusWithAggregatesFilter<"YoutubeChannelSubscription"> | $Enums.SubscriptionStatus
    subscribedAt?: DateTimeNullableWithAggregatesFilter<"YoutubeChannelSubscription"> | Date | string | null
    lastSeenAt?: DateTimeWithAggregatesFilter<"YoutubeChannelSubscription"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"YoutubeChannelSubscription"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"YoutubeChannelSubscription"> | Date | string
  }

  export type YoutubeVideoWhereInput = {
    AND?: YoutubeVideoWhereInput | YoutubeVideoWhereInput[]
    OR?: YoutubeVideoWhereInput[]
    NOT?: YoutubeVideoWhereInput | YoutubeVideoWhereInput[]
    id?: StringFilter<"YoutubeVideo"> | string
    youtubeVideoId?: StringFilter<"YoutubeVideo"> | string
    channelId?: StringFilter<"YoutubeVideo"> | string
    title?: StringFilter<"YoutubeVideo"> | string
    description?: StringFilter<"YoutubeVideo"> | string
    thumbnailUrl?: StringFilter<"YoutubeVideo"> | string
    publishedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    durationSeconds?: IntFilter<"YoutubeVideo"> | number
    canonicalUrl?: StringFilter<"YoutubeVideo"> | string
    isLive?: BoolNullableFilter<"YoutubeVideo"> | boolean | null
    isPremiere?: BoolNullableFilter<"YoutubeVideo"> | boolean | null
    detectedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFilter<"YoutubeVideo"> | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFilter<"YoutubeVideo"> | $Enums.ProcessingLifecycleStatus
    analysisSummary?: StringNullableFilter<"YoutubeVideo"> | string | null
    analysisTopicsJson?: JsonNullableFilter<"YoutubeVideo">
    analysisClassificationJson?: JsonNullableFilter<"YoutubeVideo">
    analysisRelevanceScore?: FloatNullableFilter<"YoutubeVideo"> | number | null
    analysisSignalsJson?: JsonNullableFilter<"YoutubeVideo">
    analysisError?: StringNullableFilter<"YoutubeVideo"> | string | null
    analyzedAt?: DateTimeNullableFilter<"YoutubeVideo"> | Date | string | null
    createdAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    channel?: XOR<YoutubeChannelScalarRelationFilter, YoutubeChannelWhereInput>
    jobExecutions?: JobExecutionListRelationFilter
  }

  export type YoutubeVideoOrderByWithRelationInput = {
    id?: SortOrder
    youtubeVideoId?: SortOrder
    channelId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    thumbnailUrl?: SortOrder
    publishedAt?: SortOrder
    durationSeconds?: SortOrder
    canonicalUrl?: SortOrder
    isLive?: SortOrderInput | SortOrder
    isPremiere?: SortOrderInput | SortOrder
    detectedAt?: SortOrder
    analysisStatus?: SortOrder
    processingLifecycleStatus?: SortOrder
    analysisSummary?: SortOrderInput | SortOrder
    analysisTopicsJson?: SortOrderInput | SortOrder
    analysisClassificationJson?: SortOrderInput | SortOrder
    analysisRelevanceScore?: SortOrderInput | SortOrder
    analysisSignalsJson?: SortOrderInput | SortOrder
    analysisError?: SortOrderInput | SortOrder
    analyzedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    channel?: YoutubeChannelOrderByWithRelationInput
    jobExecutions?: JobExecutionOrderByRelationAggregateInput
  }

  export type YoutubeVideoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    youtubeVideoId?: string
    AND?: YoutubeVideoWhereInput | YoutubeVideoWhereInput[]
    OR?: YoutubeVideoWhereInput[]
    NOT?: YoutubeVideoWhereInput | YoutubeVideoWhereInput[]
    channelId?: StringFilter<"YoutubeVideo"> | string
    title?: StringFilter<"YoutubeVideo"> | string
    description?: StringFilter<"YoutubeVideo"> | string
    thumbnailUrl?: StringFilter<"YoutubeVideo"> | string
    publishedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    durationSeconds?: IntFilter<"YoutubeVideo"> | number
    canonicalUrl?: StringFilter<"YoutubeVideo"> | string
    isLive?: BoolNullableFilter<"YoutubeVideo"> | boolean | null
    isPremiere?: BoolNullableFilter<"YoutubeVideo"> | boolean | null
    detectedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFilter<"YoutubeVideo"> | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFilter<"YoutubeVideo"> | $Enums.ProcessingLifecycleStatus
    analysisSummary?: StringNullableFilter<"YoutubeVideo"> | string | null
    analysisTopicsJson?: JsonNullableFilter<"YoutubeVideo">
    analysisClassificationJson?: JsonNullableFilter<"YoutubeVideo">
    analysisRelevanceScore?: FloatNullableFilter<"YoutubeVideo"> | number | null
    analysisSignalsJson?: JsonNullableFilter<"YoutubeVideo">
    analysisError?: StringNullableFilter<"YoutubeVideo"> | string | null
    analyzedAt?: DateTimeNullableFilter<"YoutubeVideo"> | Date | string | null
    createdAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    channel?: XOR<YoutubeChannelScalarRelationFilter, YoutubeChannelWhereInput>
    jobExecutions?: JobExecutionListRelationFilter
  }, "id" | "youtubeVideoId">

  export type YoutubeVideoOrderByWithAggregationInput = {
    id?: SortOrder
    youtubeVideoId?: SortOrder
    channelId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    thumbnailUrl?: SortOrder
    publishedAt?: SortOrder
    durationSeconds?: SortOrder
    canonicalUrl?: SortOrder
    isLive?: SortOrderInput | SortOrder
    isPremiere?: SortOrderInput | SortOrder
    detectedAt?: SortOrder
    analysisStatus?: SortOrder
    processingLifecycleStatus?: SortOrder
    analysisSummary?: SortOrderInput | SortOrder
    analysisTopicsJson?: SortOrderInput | SortOrder
    analysisClassificationJson?: SortOrderInput | SortOrder
    analysisRelevanceScore?: SortOrderInput | SortOrder
    analysisSignalsJson?: SortOrderInput | SortOrder
    analysisError?: SortOrderInput | SortOrder
    analyzedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: YoutubeVideoCountOrderByAggregateInput
    _avg?: YoutubeVideoAvgOrderByAggregateInput
    _max?: YoutubeVideoMaxOrderByAggregateInput
    _min?: YoutubeVideoMinOrderByAggregateInput
    _sum?: YoutubeVideoSumOrderByAggregateInput
  }

  export type YoutubeVideoScalarWhereWithAggregatesInput = {
    AND?: YoutubeVideoScalarWhereWithAggregatesInput | YoutubeVideoScalarWhereWithAggregatesInput[]
    OR?: YoutubeVideoScalarWhereWithAggregatesInput[]
    NOT?: YoutubeVideoScalarWhereWithAggregatesInput | YoutubeVideoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    youtubeVideoId?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    channelId?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    title?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    description?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    thumbnailUrl?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    publishedAt?: DateTimeWithAggregatesFilter<"YoutubeVideo"> | Date | string
    durationSeconds?: IntWithAggregatesFilter<"YoutubeVideo"> | number
    canonicalUrl?: StringWithAggregatesFilter<"YoutubeVideo"> | string
    isLive?: BoolNullableWithAggregatesFilter<"YoutubeVideo"> | boolean | null
    isPremiere?: BoolNullableWithAggregatesFilter<"YoutubeVideo"> | boolean | null
    detectedAt?: DateTimeWithAggregatesFilter<"YoutubeVideo"> | Date | string
    analysisStatus?: EnumVideoAnalysisStatusWithAggregatesFilter<"YoutubeVideo"> | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusWithAggregatesFilter<"YoutubeVideo"> | $Enums.ProcessingLifecycleStatus
    analysisSummary?: StringNullableWithAggregatesFilter<"YoutubeVideo"> | string | null
    analysisTopicsJson?: JsonNullableWithAggregatesFilter<"YoutubeVideo">
    analysisClassificationJson?: JsonNullableWithAggregatesFilter<"YoutubeVideo">
    analysisRelevanceScore?: FloatNullableWithAggregatesFilter<"YoutubeVideo"> | number | null
    analysisSignalsJson?: JsonNullableWithAggregatesFilter<"YoutubeVideo">
    analysisError?: StringNullableWithAggregatesFilter<"YoutubeVideo"> | string | null
    analyzedAt?: DateTimeNullableWithAggregatesFilter<"YoutubeVideo"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"YoutubeVideo"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"YoutubeVideo"> | Date | string
  }

  export type WebhookEventWhereInput = {
    AND?: WebhookEventWhereInput | WebhookEventWhereInput[]
    OR?: WebhookEventWhereInput[]
    NOT?: WebhookEventWhereInput | WebhookEventWhereInput[]
    id?: StringFilter<"WebhookEvent"> | string
    externalEventId?: StringNullableFilter<"WebhookEvent"> | string | null
    eventFingerprint?: StringFilter<"WebhookEvent"> | string
    payloadJson?: JsonFilter<"WebhookEvent">
    processingStatus?: EnumWebhookProcessingStatusFilter<"WebhookEvent"> | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    errorMessage?: StringNullableFilter<"WebhookEvent"> | string | null
    createdAt?: DateTimeFilter<"WebhookEvent"> | Date | string
  }

  export type WebhookEventOrderByWithRelationInput = {
    id?: SortOrder
    externalEventId?: SortOrderInput | SortOrder
    eventFingerprint?: SortOrder
    payloadJson?: SortOrder
    processingStatus?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    externalEventId?: string
    eventFingerprint?: string
    AND?: WebhookEventWhereInput | WebhookEventWhereInput[]
    OR?: WebhookEventWhereInput[]
    NOT?: WebhookEventWhereInput | WebhookEventWhereInput[]
    payloadJson?: JsonFilter<"WebhookEvent">
    processingStatus?: EnumWebhookProcessingStatusFilter<"WebhookEvent"> | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    processedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    errorMessage?: StringNullableFilter<"WebhookEvent"> | string | null
    createdAt?: DateTimeFilter<"WebhookEvent"> | Date | string
  }, "id" | "externalEventId" | "eventFingerprint">

  export type WebhookEventOrderByWithAggregationInput = {
    id?: SortOrder
    externalEventId?: SortOrderInput | SortOrder
    eventFingerprint?: SortOrder
    payloadJson?: SortOrder
    processingStatus?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: WebhookEventCountOrderByAggregateInput
    _max?: WebhookEventMaxOrderByAggregateInput
    _min?: WebhookEventMinOrderByAggregateInput
  }

  export type WebhookEventScalarWhereWithAggregatesInput = {
    AND?: WebhookEventScalarWhereWithAggregatesInput | WebhookEventScalarWhereWithAggregatesInput[]
    OR?: WebhookEventScalarWhereWithAggregatesInput[]
    NOT?: WebhookEventScalarWhereWithAggregatesInput | WebhookEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WebhookEvent"> | string
    externalEventId?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    eventFingerprint?: StringWithAggregatesFilter<"WebhookEvent"> | string
    payloadJson?: JsonWithAggregatesFilter<"WebhookEvent">
    processingStatus?: EnumWebhookProcessingStatusWithAggregatesFilter<"WebhookEvent"> | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeWithAggregatesFilter<"WebhookEvent"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"WebhookEvent"> | Date | string | null
    errorMessage?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WebhookEvent"> | Date | string
  }

  export type JobExecutionWhereInput = {
    AND?: JobExecutionWhereInput | JobExecutionWhereInput[]
    OR?: JobExecutionWhereInput[]
    NOT?: JobExecutionWhereInput | JobExecutionWhereInput[]
    id?: StringFilter<"JobExecution"> | string
    externalJobId?: StringFilter<"JobExecution"> | string
    jobType?: EnumJobTypeFilter<"JobExecution"> | $Enums.JobType
    videoId?: StringNullableFilter<"JobExecution"> | string | null
    status?: EnumJobExecutionStatusFilter<"JobExecution"> | $Enums.JobExecutionStatus
    attemptCount?: IntFilter<"JobExecution"> | number
    traceId?: StringFilter<"JobExecution"> | string
    errorMessage?: StringNullableFilter<"JobExecution"> | string | null
    createdAt?: DateTimeFilter<"JobExecution"> | Date | string
    updatedAt?: DateTimeFilter<"JobExecution"> | Date | string
    finishedAt?: DateTimeNullableFilter<"JobExecution"> | Date | string | null
    video?: XOR<YoutubeVideoNullableScalarRelationFilter, YoutubeVideoWhereInput> | null
  }

  export type JobExecutionOrderByWithRelationInput = {
    id?: SortOrder
    externalJobId?: SortOrder
    jobType?: SortOrder
    videoId?: SortOrderInput | SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    traceId?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    finishedAt?: SortOrderInput | SortOrder
    video?: YoutubeVideoOrderByWithRelationInput
  }

  export type JobExecutionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    externalJobId?: string
    AND?: JobExecutionWhereInput | JobExecutionWhereInput[]
    OR?: JobExecutionWhereInput[]
    NOT?: JobExecutionWhereInput | JobExecutionWhereInput[]
    jobType?: EnumJobTypeFilter<"JobExecution"> | $Enums.JobType
    videoId?: StringNullableFilter<"JobExecution"> | string | null
    status?: EnumJobExecutionStatusFilter<"JobExecution"> | $Enums.JobExecutionStatus
    attemptCount?: IntFilter<"JobExecution"> | number
    traceId?: StringFilter<"JobExecution"> | string
    errorMessage?: StringNullableFilter<"JobExecution"> | string | null
    createdAt?: DateTimeFilter<"JobExecution"> | Date | string
    updatedAt?: DateTimeFilter<"JobExecution"> | Date | string
    finishedAt?: DateTimeNullableFilter<"JobExecution"> | Date | string | null
    video?: XOR<YoutubeVideoNullableScalarRelationFilter, YoutubeVideoWhereInput> | null
  }, "id" | "externalJobId">

  export type JobExecutionOrderByWithAggregationInput = {
    id?: SortOrder
    externalJobId?: SortOrder
    jobType?: SortOrder
    videoId?: SortOrderInput | SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    traceId?: SortOrder
    errorMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    finishedAt?: SortOrderInput | SortOrder
    _count?: JobExecutionCountOrderByAggregateInput
    _avg?: JobExecutionAvgOrderByAggregateInput
    _max?: JobExecutionMaxOrderByAggregateInput
    _min?: JobExecutionMinOrderByAggregateInput
    _sum?: JobExecutionSumOrderByAggregateInput
  }

  export type JobExecutionScalarWhereWithAggregatesInput = {
    AND?: JobExecutionScalarWhereWithAggregatesInput | JobExecutionScalarWhereWithAggregatesInput[]
    OR?: JobExecutionScalarWhereWithAggregatesInput[]
    NOT?: JobExecutionScalarWhereWithAggregatesInput | JobExecutionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"JobExecution"> | string
    externalJobId?: StringWithAggregatesFilter<"JobExecution"> | string
    jobType?: EnumJobTypeWithAggregatesFilter<"JobExecution"> | $Enums.JobType
    videoId?: StringNullableWithAggregatesFilter<"JobExecution"> | string | null
    status?: EnumJobExecutionStatusWithAggregatesFilter<"JobExecution"> | $Enums.JobExecutionStatus
    attemptCount?: IntWithAggregatesFilter<"JobExecution"> | number
    traceId?: StringWithAggregatesFilter<"JobExecution"> | string
    errorMessage?: StringNullableWithAggregatesFilter<"JobExecution"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"JobExecution"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"JobExecution"> | Date | string
    finishedAt?: DateTimeNullableWithAggregatesFilter<"JobExecution"> | Date | string | null
  }

  export type UserCreateInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    oauthAccounts?: OAuthAccountCreateNestedManyWithoutUserInput
    subscriptions?: YoutubeChannelSubscriptionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    oauthAccounts?: OAuthAccountUncheckedCreateNestedManyWithoutUserInput
    subscriptions?: YoutubeChannelSubscriptionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthAccounts?: OAuthAccountUpdateManyWithoutUserNestedInput
    subscriptions?: YoutubeChannelSubscriptionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthAccounts?: OAuthAccountUncheckedUpdateManyWithoutUserNestedInput
    subscriptions?: YoutubeChannelSubscriptionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OAuthAccountCreateInput = {
    id?: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt?: Date | string | null
    scope: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutOauthAccountsInput
  }

  export type OAuthAccountUncheckedCreateInput = {
    id?: string
    userId: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt?: Date | string | null
    scope: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OAuthAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutOauthAccountsNestedInput
  }

  export type OAuthAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OAuthAccountCreateManyInput = {
    id?: string
    userId: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt?: Date | string | null
    scope: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OAuthAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OAuthAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelCreateInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: YoutubeChannelSubscriptionCreateNestedManyWithoutChannelInput
    videos?: YoutubeVideoCreateNestedManyWithoutChannelInput
  }

  export type YoutubeChannelUncheckedCreateInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: YoutubeChannelSubscriptionUncheckedCreateNestedManyWithoutChannelInput
    videos?: YoutubeVideoUncheckedCreateNestedManyWithoutChannelInput
  }

  export type YoutubeChannelUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: YoutubeChannelSubscriptionUpdateManyWithoutChannelNestedInput
    videos?: YoutubeVideoUpdateManyWithoutChannelNestedInput
  }

  export type YoutubeChannelUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: YoutubeChannelSubscriptionUncheckedUpdateManyWithoutChannelNestedInput
    videos?: YoutubeVideoUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type YoutubeChannelCreateManyInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionCreateInput = {
    id?: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSubscriptionsInput
    channel: YoutubeChannelCreateNestedOneWithoutSubscriptionsInput
  }

  export type YoutubeChannelSubscriptionUncheckedCreateInput = {
    id?: string
    userId: string
    channelId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelSubscriptionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSubscriptionsNestedInput
    channel?: YoutubeChannelUpdateOneRequiredWithoutSubscriptionsNestedInput
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionCreateManyInput = {
    id?: string
    userId: string
    channelId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelSubscriptionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeVideoCreateInput = {
    id?: string
    youtubeVideoId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channel: YoutubeChannelCreateNestedOneWithoutVideosInput
    jobExecutions?: JobExecutionCreateNestedManyWithoutVideoInput
  }

  export type YoutubeVideoUncheckedCreateInput = {
    id?: string
    youtubeVideoId: string
    channelId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    jobExecutions?: JobExecutionUncheckedCreateNestedManyWithoutVideoInput
  }

  export type YoutubeVideoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channel?: YoutubeChannelUpdateOneRequiredWithoutVideosNestedInput
    jobExecutions?: JobExecutionUpdateManyWithoutVideoNestedInput
  }

  export type YoutubeVideoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    jobExecutions?: JobExecutionUncheckedUpdateManyWithoutVideoNestedInput
  }

  export type YoutubeVideoCreateManyInput = {
    id?: string
    youtubeVideoId: string
    channelId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeVideoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeVideoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventCreateInput = {
    id?: string
    externalEventId?: string | null
    eventFingerprint: string
    payloadJson: JsonNullValueInput | InputJsonValue
    processingStatus?: $Enums.WebhookProcessingStatus
    receivedAt?: Date | string
    processedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type WebhookEventUncheckedCreateInput = {
    id?: string
    externalEventId?: string | null
    eventFingerprint: string
    payloadJson: JsonNullValueInput | InputJsonValue
    processingStatus?: $Enums.WebhookProcessingStatus
    receivedAt?: Date | string
    processedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type WebhookEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    eventFingerprint?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    processingStatus?: EnumWebhookProcessingStatusFieldUpdateOperationsInput | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    eventFingerprint?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    processingStatus?: EnumWebhookProcessingStatusFieldUpdateOperationsInput | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventCreateManyInput = {
    id?: string
    externalEventId?: string | null
    eventFingerprint: string
    payloadJson: JsonNullValueInput | InputJsonValue
    processingStatus?: $Enums.WebhookProcessingStatus
    receivedAt?: Date | string
    processedAt?: Date | string | null
    errorMessage?: string | null
    createdAt?: Date | string
  }

  export type WebhookEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    eventFingerprint?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    processingStatus?: EnumWebhookProcessingStatusFieldUpdateOperationsInput | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalEventId?: NullableStringFieldUpdateOperationsInput | string | null
    eventFingerprint?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    processingStatus?: EnumWebhookProcessingStatusFieldUpdateOperationsInput | $Enums.WebhookProcessingStatus
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobExecutionCreateInput = {
    id?: string
    externalJobId: string
    jobType: $Enums.JobType
    status?: $Enums.JobExecutionStatus
    attemptCount?: number
    traceId: string
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    finishedAt?: Date | string | null
    video?: YoutubeVideoCreateNestedOneWithoutJobExecutionsInput
  }

  export type JobExecutionUncheckedCreateInput = {
    id?: string
    externalJobId: string
    jobType: $Enums.JobType
    videoId?: string | null
    status?: $Enums.JobExecutionStatus
    attemptCount?: number
    traceId: string
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    finishedAt?: Date | string | null
  }

  export type JobExecutionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    video?: YoutubeVideoUpdateOneWithoutJobExecutionsNestedInput
  }

  export type JobExecutionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    videoId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobExecutionCreateManyInput = {
    id?: string
    externalJobId: string
    jobType: $Enums.JobType
    videoId?: string | null
    status?: $Enums.JobExecutionStatus
    attemptCount?: number
    traceId: string
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    finishedAt?: Date | string | null
  }

  export type JobExecutionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobExecutionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    videoId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type OAuthAccountListRelationFilter = {
    every?: OAuthAccountWhereInput
    some?: OAuthAccountWhereInput
    none?: OAuthAccountWhereInput
  }

  export type YoutubeChannelSubscriptionListRelationFilter = {
    every?: YoutubeChannelSubscriptionWhereInput
    some?: YoutubeChannelSubscriptionWhereInput
    none?: YoutubeChannelSubscriptionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OAuthAccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type YoutubeChannelSubscriptionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumOAuthProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.OAuthProvider | EnumOAuthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOAuthProviderFilter<$PrismaModel> | $Enums.OAuthProvider
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type OAuthAccountProviderProviderAccountIdCompoundUniqueInput = {
    provider: $Enums.OAuthProvider
    providerAccountId: string
  }

  export type OAuthAccountCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    accessTokenEncrypted?: SortOrder
    refreshTokenEncrypted?: SortOrder
    tokenExpiresAt?: SortOrder
    scope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OAuthAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    accessTokenEncrypted?: SortOrder
    refreshTokenEncrypted?: SortOrder
    tokenExpiresAt?: SortOrder
    scope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OAuthAccountMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    accessTokenEncrypted?: SortOrder
    refreshTokenEncrypted?: SortOrder
    tokenExpiresAt?: SortOrder
    scope?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumOAuthProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OAuthProvider | EnumOAuthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOAuthProviderWithAggregatesFilter<$PrismaModel> | $Enums.OAuthProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOAuthProviderFilter<$PrismaModel>
    _max?: NestedEnumOAuthProviderFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type YoutubeVideoListRelationFilter = {
    every?: YoutubeVideoWhereInput
    some?: YoutubeVideoWhereInput
    none?: YoutubeVideoWhereInput
  }

  export type YoutubeVideoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type YoutubeChannelCountOrderByAggregateInput = {
    id?: SortOrder
    youtubeChannelId?: SortOrder
    title?: SortOrder
    handle?: SortOrder
    isActive?: SortOrder
    lastSyncedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeChannelMaxOrderByAggregateInput = {
    id?: SortOrder
    youtubeChannelId?: SortOrder
    title?: SortOrder
    handle?: SortOrder
    isActive?: SortOrder
    lastSyncedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeChannelMinOrderByAggregateInput = {
    id?: SortOrder
    youtubeChannelId?: SortOrder
    title?: SortOrder
    handle?: SortOrder
    isActive?: SortOrder
    lastSyncedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
  }

  export type YoutubeChannelScalarRelationFilter = {
    is?: YoutubeChannelWhereInput
    isNot?: YoutubeChannelWhereInput
  }

  export type YoutubeChannelSubscriptionUserIdChannelIdCompoundUniqueInput = {
    userId: string
    channelId: string
  }

  export type YoutubeChannelSubscriptionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    channelId?: SortOrder
    subscriptionStatus?: SortOrder
    subscribedAt?: SortOrder
    lastSeenAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeChannelSubscriptionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    channelId?: SortOrder
    subscriptionStatus?: SortOrder
    subscribedAt?: SortOrder
    lastSeenAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeChannelSubscriptionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    channelId?: SortOrder
    subscriptionStatus?: SortOrder
    subscribedAt?: SortOrder
    lastSeenAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type EnumVideoAnalysisStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoAnalysisStatus | EnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoAnalysisStatusFilter<$PrismaModel> | $Enums.VideoAnalysisStatus
  }

  export type EnumProcessingLifecycleStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcessingLifecycleStatus | EnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProcessingLifecycleStatusFilter<$PrismaModel> | $Enums.ProcessingLifecycleStatus
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type JobExecutionListRelationFilter = {
    every?: JobExecutionWhereInput
    some?: JobExecutionWhereInput
    none?: JobExecutionWhereInput
  }

  export type JobExecutionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type YoutubeVideoCountOrderByAggregateInput = {
    id?: SortOrder
    youtubeVideoId?: SortOrder
    channelId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    thumbnailUrl?: SortOrder
    publishedAt?: SortOrder
    durationSeconds?: SortOrder
    canonicalUrl?: SortOrder
    isLive?: SortOrder
    isPremiere?: SortOrder
    detectedAt?: SortOrder
    analysisStatus?: SortOrder
    processingLifecycleStatus?: SortOrder
    analysisSummary?: SortOrder
    analysisTopicsJson?: SortOrder
    analysisClassificationJson?: SortOrder
    analysisRelevanceScore?: SortOrder
    analysisSignalsJson?: SortOrder
    analysisError?: SortOrder
    analyzedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeVideoAvgOrderByAggregateInput = {
    durationSeconds?: SortOrder
    analysisRelevanceScore?: SortOrder
  }

  export type YoutubeVideoMaxOrderByAggregateInput = {
    id?: SortOrder
    youtubeVideoId?: SortOrder
    channelId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    thumbnailUrl?: SortOrder
    publishedAt?: SortOrder
    durationSeconds?: SortOrder
    canonicalUrl?: SortOrder
    isLive?: SortOrder
    isPremiere?: SortOrder
    detectedAt?: SortOrder
    analysisStatus?: SortOrder
    processingLifecycleStatus?: SortOrder
    analysisSummary?: SortOrder
    analysisRelevanceScore?: SortOrder
    analysisError?: SortOrder
    analyzedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeVideoMinOrderByAggregateInput = {
    id?: SortOrder
    youtubeVideoId?: SortOrder
    channelId?: SortOrder
    title?: SortOrder
    description?: SortOrder
    thumbnailUrl?: SortOrder
    publishedAt?: SortOrder
    durationSeconds?: SortOrder
    canonicalUrl?: SortOrder
    isLive?: SortOrder
    isPremiere?: SortOrder
    detectedAt?: SortOrder
    analysisStatus?: SortOrder
    processingLifecycleStatus?: SortOrder
    analysisSummary?: SortOrder
    analysisRelevanceScore?: SortOrder
    analysisError?: SortOrder
    analyzedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type YoutubeVideoSumOrderByAggregateInput = {
    durationSeconds?: SortOrder
    analysisRelevanceScore?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type EnumVideoAnalysisStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoAnalysisStatus | EnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoAnalysisStatusWithAggregatesFilter<$PrismaModel> | $Enums.VideoAnalysisStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVideoAnalysisStatusFilter<$PrismaModel>
    _max?: NestedEnumVideoAnalysisStatusFilter<$PrismaModel>
  }

  export type EnumProcessingLifecycleStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcessingLifecycleStatus | EnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProcessingLifecycleStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProcessingLifecycleStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProcessingLifecycleStatusFilter<$PrismaModel>
    _max?: NestedEnumProcessingLifecycleStatusFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type EnumWebhookProcessingStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookProcessingStatus | EnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookProcessingStatusFilter<$PrismaModel> | $Enums.WebhookProcessingStatus
  }

  export type WebhookEventCountOrderByAggregateInput = {
    id?: SortOrder
    externalEventId?: SortOrder
    eventFingerprint?: SortOrder
    payloadJson?: SortOrder
    processingStatus?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventMaxOrderByAggregateInput = {
    id?: SortOrder
    externalEventId?: SortOrder
    eventFingerprint?: SortOrder
    processingStatus?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventMinOrderByAggregateInput = {
    id?: SortOrder
    externalEventId?: SortOrder
    eventFingerprint?: SortOrder
    processingStatus?: SortOrder
    receivedAt?: SortOrder
    processedAt?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumWebhookProcessingStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookProcessingStatus | EnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookProcessingStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookProcessingStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookProcessingStatusFilter<$PrismaModel>
    _max?: NestedEnumWebhookProcessingStatusFilter<$PrismaModel>
  }

  export type EnumJobTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumJobTypeFilter<$PrismaModel> | $Enums.JobType
  }

  export type EnumJobExecutionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.JobExecutionStatus | EnumJobExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobExecutionStatusFilter<$PrismaModel> | $Enums.JobExecutionStatus
  }

  export type YoutubeVideoNullableScalarRelationFilter = {
    is?: YoutubeVideoWhereInput | null
    isNot?: YoutubeVideoWhereInput | null
  }

  export type JobExecutionCountOrderByAggregateInput = {
    id?: SortOrder
    externalJobId?: SortOrder
    jobType?: SortOrder
    videoId?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    traceId?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    finishedAt?: SortOrder
  }

  export type JobExecutionAvgOrderByAggregateInput = {
    attemptCount?: SortOrder
  }

  export type JobExecutionMaxOrderByAggregateInput = {
    id?: SortOrder
    externalJobId?: SortOrder
    jobType?: SortOrder
    videoId?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    traceId?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    finishedAt?: SortOrder
  }

  export type JobExecutionMinOrderByAggregateInput = {
    id?: SortOrder
    externalJobId?: SortOrder
    jobType?: SortOrder
    videoId?: SortOrder
    status?: SortOrder
    attemptCount?: SortOrder
    traceId?: SortOrder
    errorMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    finishedAt?: SortOrder
  }

  export type JobExecutionSumOrderByAggregateInput = {
    attemptCount?: SortOrder
  }

  export type EnumJobTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumJobTypeWithAggregatesFilter<$PrismaModel> | $Enums.JobType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobTypeFilter<$PrismaModel>
    _max?: NestedEnumJobTypeFilter<$PrismaModel>
  }

  export type EnumJobExecutionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobExecutionStatus | EnumJobExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobExecutionStatusWithAggregatesFilter<$PrismaModel> | $Enums.JobExecutionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobExecutionStatusFilter<$PrismaModel>
    _max?: NestedEnumJobExecutionStatusFilter<$PrismaModel>
  }

  export type OAuthAccountCreateNestedManyWithoutUserInput = {
    create?: XOR<OAuthAccountCreateWithoutUserInput, OAuthAccountUncheckedCreateWithoutUserInput> | OAuthAccountCreateWithoutUserInput[] | OAuthAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OAuthAccountCreateOrConnectWithoutUserInput | OAuthAccountCreateOrConnectWithoutUserInput[]
    createMany?: OAuthAccountCreateManyUserInputEnvelope
    connect?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
  }

  export type YoutubeChannelSubscriptionCreateNestedManyWithoutUserInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutUserInput, YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput> | YoutubeChannelSubscriptionCreateWithoutUserInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput | YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyUserInputEnvelope
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
  }

  export type OAuthAccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OAuthAccountCreateWithoutUserInput, OAuthAccountUncheckedCreateWithoutUserInput> | OAuthAccountCreateWithoutUserInput[] | OAuthAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OAuthAccountCreateOrConnectWithoutUserInput | OAuthAccountCreateOrConnectWithoutUserInput[]
    createMany?: OAuthAccountCreateManyUserInputEnvelope
    connect?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
  }

  export type YoutubeChannelSubscriptionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutUserInput, YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput> | YoutubeChannelSubscriptionCreateWithoutUserInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput | YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyUserInputEnvelope
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OAuthAccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<OAuthAccountCreateWithoutUserInput, OAuthAccountUncheckedCreateWithoutUserInput> | OAuthAccountCreateWithoutUserInput[] | OAuthAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OAuthAccountCreateOrConnectWithoutUserInput | OAuthAccountCreateOrConnectWithoutUserInput[]
    upsert?: OAuthAccountUpsertWithWhereUniqueWithoutUserInput | OAuthAccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OAuthAccountCreateManyUserInputEnvelope
    set?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    disconnect?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    delete?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    connect?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    update?: OAuthAccountUpdateWithWhereUniqueWithoutUserInput | OAuthAccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OAuthAccountUpdateManyWithWhereWithoutUserInput | OAuthAccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OAuthAccountScalarWhereInput | OAuthAccountScalarWhereInput[]
  }

  export type YoutubeChannelSubscriptionUpdateManyWithoutUserNestedInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutUserInput, YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput> | YoutubeChannelSubscriptionCreateWithoutUserInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput | YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput[]
    upsert?: YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutUserInput | YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyUserInputEnvelope
    set?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    disconnect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    delete?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    update?: YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutUserInput | YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: YoutubeChannelSubscriptionUpdateManyWithWhereWithoutUserInput | YoutubeChannelSubscriptionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: YoutubeChannelSubscriptionScalarWhereInput | YoutubeChannelSubscriptionScalarWhereInput[]
  }

  export type OAuthAccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OAuthAccountCreateWithoutUserInput, OAuthAccountUncheckedCreateWithoutUserInput> | OAuthAccountCreateWithoutUserInput[] | OAuthAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OAuthAccountCreateOrConnectWithoutUserInput | OAuthAccountCreateOrConnectWithoutUserInput[]
    upsert?: OAuthAccountUpsertWithWhereUniqueWithoutUserInput | OAuthAccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OAuthAccountCreateManyUserInputEnvelope
    set?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    disconnect?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    delete?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    connect?: OAuthAccountWhereUniqueInput | OAuthAccountWhereUniqueInput[]
    update?: OAuthAccountUpdateWithWhereUniqueWithoutUserInput | OAuthAccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OAuthAccountUpdateManyWithWhereWithoutUserInput | OAuthAccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OAuthAccountScalarWhereInput | OAuthAccountScalarWhereInput[]
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutUserInput, YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput> | YoutubeChannelSubscriptionCreateWithoutUserInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput | YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput[]
    upsert?: YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutUserInput | YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyUserInputEnvelope
    set?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    disconnect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    delete?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    update?: YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutUserInput | YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: YoutubeChannelSubscriptionUpdateManyWithWhereWithoutUserInput | YoutubeChannelSubscriptionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: YoutubeChannelSubscriptionScalarWhereInput | YoutubeChannelSubscriptionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutOauthAccountsInput = {
    create?: XOR<UserCreateWithoutOauthAccountsInput, UserUncheckedCreateWithoutOauthAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutOauthAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumOAuthProviderFieldUpdateOperationsInput = {
    set?: $Enums.OAuthProvider
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutOauthAccountsNestedInput = {
    create?: XOR<UserCreateWithoutOauthAccountsInput, UserUncheckedCreateWithoutOauthAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutOauthAccountsInput
    upsert?: UserUpsertWithoutOauthAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOauthAccountsInput, UserUpdateWithoutOauthAccountsInput>, UserUncheckedUpdateWithoutOauthAccountsInput>
  }

  export type YoutubeChannelSubscriptionCreateNestedManyWithoutChannelInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput> | YoutubeChannelSubscriptionCreateWithoutChannelInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput | YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyChannelInputEnvelope
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
  }

  export type YoutubeVideoCreateNestedManyWithoutChannelInput = {
    create?: XOR<YoutubeVideoCreateWithoutChannelInput, YoutubeVideoUncheckedCreateWithoutChannelInput> | YoutubeVideoCreateWithoutChannelInput[] | YoutubeVideoUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeVideoCreateOrConnectWithoutChannelInput | YoutubeVideoCreateOrConnectWithoutChannelInput[]
    createMany?: YoutubeVideoCreateManyChannelInputEnvelope
    connect?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
  }

  export type YoutubeChannelSubscriptionUncheckedCreateNestedManyWithoutChannelInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput> | YoutubeChannelSubscriptionCreateWithoutChannelInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput | YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyChannelInputEnvelope
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
  }

  export type YoutubeVideoUncheckedCreateNestedManyWithoutChannelInput = {
    create?: XOR<YoutubeVideoCreateWithoutChannelInput, YoutubeVideoUncheckedCreateWithoutChannelInput> | YoutubeVideoCreateWithoutChannelInput[] | YoutubeVideoUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeVideoCreateOrConnectWithoutChannelInput | YoutubeVideoCreateOrConnectWithoutChannelInput[]
    createMany?: YoutubeVideoCreateManyChannelInputEnvelope
    connect?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type YoutubeChannelSubscriptionUpdateManyWithoutChannelNestedInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput> | YoutubeChannelSubscriptionCreateWithoutChannelInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput | YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput[]
    upsert?: YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutChannelInput | YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyChannelInputEnvelope
    set?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    disconnect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    delete?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    update?: YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutChannelInput | YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: YoutubeChannelSubscriptionUpdateManyWithWhereWithoutChannelInput | YoutubeChannelSubscriptionUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: YoutubeChannelSubscriptionScalarWhereInput | YoutubeChannelSubscriptionScalarWhereInput[]
  }

  export type YoutubeVideoUpdateManyWithoutChannelNestedInput = {
    create?: XOR<YoutubeVideoCreateWithoutChannelInput, YoutubeVideoUncheckedCreateWithoutChannelInput> | YoutubeVideoCreateWithoutChannelInput[] | YoutubeVideoUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeVideoCreateOrConnectWithoutChannelInput | YoutubeVideoCreateOrConnectWithoutChannelInput[]
    upsert?: YoutubeVideoUpsertWithWhereUniqueWithoutChannelInput | YoutubeVideoUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: YoutubeVideoCreateManyChannelInputEnvelope
    set?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    disconnect?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    delete?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    connect?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    update?: YoutubeVideoUpdateWithWhereUniqueWithoutChannelInput | YoutubeVideoUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: YoutubeVideoUpdateManyWithWhereWithoutChannelInput | YoutubeVideoUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: YoutubeVideoScalarWhereInput | YoutubeVideoScalarWhereInput[]
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: XOR<YoutubeChannelSubscriptionCreateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput> | YoutubeChannelSubscriptionCreateWithoutChannelInput[] | YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput | YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput[]
    upsert?: YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutChannelInput | YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: YoutubeChannelSubscriptionCreateManyChannelInputEnvelope
    set?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    disconnect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    delete?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    connect?: YoutubeChannelSubscriptionWhereUniqueInput | YoutubeChannelSubscriptionWhereUniqueInput[]
    update?: YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutChannelInput | YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: YoutubeChannelSubscriptionUpdateManyWithWhereWithoutChannelInput | YoutubeChannelSubscriptionUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: YoutubeChannelSubscriptionScalarWhereInput | YoutubeChannelSubscriptionScalarWhereInput[]
  }

  export type YoutubeVideoUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: XOR<YoutubeVideoCreateWithoutChannelInput, YoutubeVideoUncheckedCreateWithoutChannelInput> | YoutubeVideoCreateWithoutChannelInput[] | YoutubeVideoUncheckedCreateWithoutChannelInput[]
    connectOrCreate?: YoutubeVideoCreateOrConnectWithoutChannelInput | YoutubeVideoCreateOrConnectWithoutChannelInput[]
    upsert?: YoutubeVideoUpsertWithWhereUniqueWithoutChannelInput | YoutubeVideoUpsertWithWhereUniqueWithoutChannelInput[]
    createMany?: YoutubeVideoCreateManyChannelInputEnvelope
    set?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    disconnect?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    delete?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    connect?: YoutubeVideoWhereUniqueInput | YoutubeVideoWhereUniqueInput[]
    update?: YoutubeVideoUpdateWithWhereUniqueWithoutChannelInput | YoutubeVideoUpdateWithWhereUniqueWithoutChannelInput[]
    updateMany?: YoutubeVideoUpdateManyWithWhereWithoutChannelInput | YoutubeVideoUpdateManyWithWhereWithoutChannelInput[]
    deleteMany?: YoutubeVideoScalarWhereInput | YoutubeVideoScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSubscriptionsInput
    connect?: UserWhereUniqueInput
  }

  export type YoutubeChannelCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<YoutubeChannelCreateWithoutSubscriptionsInput, YoutubeChannelUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: YoutubeChannelCreateOrConnectWithoutSubscriptionsInput
    connect?: YoutubeChannelWhereUniqueInput
  }

  export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus
  }

  export type UserUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSubscriptionsInput
    upsert?: UserUpsertWithoutSubscriptionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSubscriptionsInput, UserUpdateWithoutSubscriptionsInput>, UserUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type YoutubeChannelUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<YoutubeChannelCreateWithoutSubscriptionsInput, YoutubeChannelUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: YoutubeChannelCreateOrConnectWithoutSubscriptionsInput
    upsert?: YoutubeChannelUpsertWithoutSubscriptionsInput
    connect?: YoutubeChannelWhereUniqueInput
    update?: XOR<XOR<YoutubeChannelUpdateToOneWithWhereWithoutSubscriptionsInput, YoutubeChannelUpdateWithoutSubscriptionsInput>, YoutubeChannelUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type YoutubeChannelCreateNestedOneWithoutVideosInput = {
    create?: XOR<YoutubeChannelCreateWithoutVideosInput, YoutubeChannelUncheckedCreateWithoutVideosInput>
    connectOrCreate?: YoutubeChannelCreateOrConnectWithoutVideosInput
    connect?: YoutubeChannelWhereUniqueInput
  }

  export type JobExecutionCreateNestedManyWithoutVideoInput = {
    create?: XOR<JobExecutionCreateWithoutVideoInput, JobExecutionUncheckedCreateWithoutVideoInput> | JobExecutionCreateWithoutVideoInput[] | JobExecutionUncheckedCreateWithoutVideoInput[]
    connectOrCreate?: JobExecutionCreateOrConnectWithoutVideoInput | JobExecutionCreateOrConnectWithoutVideoInput[]
    createMany?: JobExecutionCreateManyVideoInputEnvelope
    connect?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
  }

  export type JobExecutionUncheckedCreateNestedManyWithoutVideoInput = {
    create?: XOR<JobExecutionCreateWithoutVideoInput, JobExecutionUncheckedCreateWithoutVideoInput> | JobExecutionCreateWithoutVideoInput[] | JobExecutionUncheckedCreateWithoutVideoInput[]
    connectOrCreate?: JobExecutionCreateOrConnectWithoutVideoInput | JobExecutionCreateOrConnectWithoutVideoInput[]
    createMany?: JobExecutionCreateManyVideoInputEnvelope
    connect?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type EnumVideoAnalysisStatusFieldUpdateOperationsInput = {
    set?: $Enums.VideoAnalysisStatus
  }

  export type EnumProcessingLifecycleStatusFieldUpdateOperationsInput = {
    set?: $Enums.ProcessingLifecycleStatus
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type YoutubeChannelUpdateOneRequiredWithoutVideosNestedInput = {
    create?: XOR<YoutubeChannelCreateWithoutVideosInput, YoutubeChannelUncheckedCreateWithoutVideosInput>
    connectOrCreate?: YoutubeChannelCreateOrConnectWithoutVideosInput
    upsert?: YoutubeChannelUpsertWithoutVideosInput
    connect?: YoutubeChannelWhereUniqueInput
    update?: XOR<XOR<YoutubeChannelUpdateToOneWithWhereWithoutVideosInput, YoutubeChannelUpdateWithoutVideosInput>, YoutubeChannelUncheckedUpdateWithoutVideosInput>
  }

  export type JobExecutionUpdateManyWithoutVideoNestedInput = {
    create?: XOR<JobExecutionCreateWithoutVideoInput, JobExecutionUncheckedCreateWithoutVideoInput> | JobExecutionCreateWithoutVideoInput[] | JobExecutionUncheckedCreateWithoutVideoInput[]
    connectOrCreate?: JobExecutionCreateOrConnectWithoutVideoInput | JobExecutionCreateOrConnectWithoutVideoInput[]
    upsert?: JobExecutionUpsertWithWhereUniqueWithoutVideoInput | JobExecutionUpsertWithWhereUniqueWithoutVideoInput[]
    createMany?: JobExecutionCreateManyVideoInputEnvelope
    set?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    disconnect?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    delete?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    connect?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    update?: JobExecutionUpdateWithWhereUniqueWithoutVideoInput | JobExecutionUpdateWithWhereUniqueWithoutVideoInput[]
    updateMany?: JobExecutionUpdateManyWithWhereWithoutVideoInput | JobExecutionUpdateManyWithWhereWithoutVideoInput[]
    deleteMany?: JobExecutionScalarWhereInput | JobExecutionScalarWhereInput[]
  }

  export type JobExecutionUncheckedUpdateManyWithoutVideoNestedInput = {
    create?: XOR<JobExecutionCreateWithoutVideoInput, JobExecutionUncheckedCreateWithoutVideoInput> | JobExecutionCreateWithoutVideoInput[] | JobExecutionUncheckedCreateWithoutVideoInput[]
    connectOrCreate?: JobExecutionCreateOrConnectWithoutVideoInput | JobExecutionCreateOrConnectWithoutVideoInput[]
    upsert?: JobExecutionUpsertWithWhereUniqueWithoutVideoInput | JobExecutionUpsertWithWhereUniqueWithoutVideoInput[]
    createMany?: JobExecutionCreateManyVideoInputEnvelope
    set?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    disconnect?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    delete?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    connect?: JobExecutionWhereUniqueInput | JobExecutionWhereUniqueInput[]
    update?: JobExecutionUpdateWithWhereUniqueWithoutVideoInput | JobExecutionUpdateWithWhereUniqueWithoutVideoInput[]
    updateMany?: JobExecutionUpdateManyWithWhereWithoutVideoInput | JobExecutionUpdateManyWithWhereWithoutVideoInput[]
    deleteMany?: JobExecutionScalarWhereInput | JobExecutionScalarWhereInput[]
  }

  export type EnumWebhookProcessingStatusFieldUpdateOperationsInput = {
    set?: $Enums.WebhookProcessingStatus
  }

  export type YoutubeVideoCreateNestedOneWithoutJobExecutionsInput = {
    create?: XOR<YoutubeVideoCreateWithoutJobExecutionsInput, YoutubeVideoUncheckedCreateWithoutJobExecutionsInput>
    connectOrCreate?: YoutubeVideoCreateOrConnectWithoutJobExecutionsInput
    connect?: YoutubeVideoWhereUniqueInput
  }

  export type EnumJobTypeFieldUpdateOperationsInput = {
    set?: $Enums.JobType
  }

  export type EnumJobExecutionStatusFieldUpdateOperationsInput = {
    set?: $Enums.JobExecutionStatus
  }

  export type YoutubeVideoUpdateOneWithoutJobExecutionsNestedInput = {
    create?: XOR<YoutubeVideoCreateWithoutJobExecutionsInput, YoutubeVideoUncheckedCreateWithoutJobExecutionsInput>
    connectOrCreate?: YoutubeVideoCreateOrConnectWithoutJobExecutionsInput
    upsert?: YoutubeVideoUpsertWithoutJobExecutionsInput
    disconnect?: YoutubeVideoWhereInput | boolean
    delete?: YoutubeVideoWhereInput | boolean
    connect?: YoutubeVideoWhereUniqueInput
    update?: XOR<XOR<YoutubeVideoUpdateToOneWithWhereWithoutJobExecutionsInput, YoutubeVideoUpdateWithoutJobExecutionsInput>, YoutubeVideoUncheckedUpdateWithoutJobExecutionsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumOAuthProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.OAuthProvider | EnumOAuthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOAuthProviderFilter<$PrismaModel> | $Enums.OAuthProvider
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumOAuthProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OAuthProvider | EnumOAuthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OAuthProvider[] | ListEnumOAuthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOAuthProviderWithAggregatesFilter<$PrismaModel> | $Enums.OAuthProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOAuthProviderFilter<$PrismaModel>
    _max?: NestedEnumOAuthProviderFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
  }

  export type NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedEnumVideoAnalysisStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoAnalysisStatus | EnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoAnalysisStatusFilter<$PrismaModel> | $Enums.VideoAnalysisStatus
  }

  export type NestedEnumProcessingLifecycleStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcessingLifecycleStatus | EnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProcessingLifecycleStatusFilter<$PrismaModel> | $Enums.ProcessingLifecycleStatus
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type NestedEnumVideoAnalysisStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.VideoAnalysisStatus | EnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    in?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.VideoAnalysisStatus[] | ListEnumVideoAnalysisStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumVideoAnalysisStatusWithAggregatesFilter<$PrismaModel> | $Enums.VideoAnalysisStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVideoAnalysisStatusFilter<$PrismaModel>
    _max?: NestedEnumVideoAnalysisStatusFilter<$PrismaModel>
  }

  export type NestedEnumProcessingLifecycleStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProcessingLifecycleStatus | EnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProcessingLifecycleStatus[] | ListEnumProcessingLifecycleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProcessingLifecycleStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProcessingLifecycleStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProcessingLifecycleStatusFilter<$PrismaModel>
    _max?: NestedEnumProcessingLifecycleStatusFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedEnumWebhookProcessingStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookProcessingStatus | EnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookProcessingStatusFilter<$PrismaModel> | $Enums.WebhookProcessingStatus
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumWebhookProcessingStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookProcessingStatus | EnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookProcessingStatus[] | ListEnumWebhookProcessingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookProcessingStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookProcessingStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookProcessingStatusFilter<$PrismaModel>
    _max?: NestedEnumWebhookProcessingStatusFilter<$PrismaModel>
  }

  export type NestedEnumJobTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumJobTypeFilter<$PrismaModel> | $Enums.JobType
  }

  export type NestedEnumJobExecutionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.JobExecutionStatus | EnumJobExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobExecutionStatusFilter<$PrismaModel> | $Enums.JobExecutionStatus
  }

  export type NestedEnumJobTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobType[] | ListEnumJobTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumJobTypeWithAggregatesFilter<$PrismaModel> | $Enums.JobType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobTypeFilter<$PrismaModel>
    _max?: NestedEnumJobTypeFilter<$PrismaModel>
  }

  export type NestedEnumJobExecutionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobExecutionStatus | EnumJobExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.JobExecutionStatus[] | ListEnumJobExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumJobExecutionStatusWithAggregatesFilter<$PrismaModel> | $Enums.JobExecutionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobExecutionStatusFilter<$PrismaModel>
    _max?: NestedEnumJobExecutionStatusFilter<$PrismaModel>
  }

  export type OAuthAccountCreateWithoutUserInput = {
    id?: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt?: Date | string | null
    scope: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OAuthAccountUncheckedCreateWithoutUserInput = {
    id?: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt?: Date | string | null
    scope: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OAuthAccountCreateOrConnectWithoutUserInput = {
    where: OAuthAccountWhereUniqueInput
    create: XOR<OAuthAccountCreateWithoutUserInput, OAuthAccountUncheckedCreateWithoutUserInput>
  }

  export type OAuthAccountCreateManyUserInputEnvelope = {
    data: OAuthAccountCreateManyUserInput | OAuthAccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type YoutubeChannelSubscriptionCreateWithoutUserInput = {
    id?: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    channel: YoutubeChannelCreateNestedOneWithoutSubscriptionsInput
  }

  export type YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput = {
    id?: string
    channelId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelSubscriptionCreateOrConnectWithoutUserInput = {
    where: YoutubeChannelSubscriptionWhereUniqueInput
    create: XOR<YoutubeChannelSubscriptionCreateWithoutUserInput, YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput>
  }

  export type YoutubeChannelSubscriptionCreateManyUserInputEnvelope = {
    data: YoutubeChannelSubscriptionCreateManyUserInput | YoutubeChannelSubscriptionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type OAuthAccountUpsertWithWhereUniqueWithoutUserInput = {
    where: OAuthAccountWhereUniqueInput
    update: XOR<OAuthAccountUpdateWithoutUserInput, OAuthAccountUncheckedUpdateWithoutUserInput>
    create: XOR<OAuthAccountCreateWithoutUserInput, OAuthAccountUncheckedCreateWithoutUserInput>
  }

  export type OAuthAccountUpdateWithWhereUniqueWithoutUserInput = {
    where: OAuthAccountWhereUniqueInput
    data: XOR<OAuthAccountUpdateWithoutUserInput, OAuthAccountUncheckedUpdateWithoutUserInput>
  }

  export type OAuthAccountUpdateManyWithWhereWithoutUserInput = {
    where: OAuthAccountScalarWhereInput
    data: XOR<OAuthAccountUpdateManyMutationInput, OAuthAccountUncheckedUpdateManyWithoutUserInput>
  }

  export type OAuthAccountScalarWhereInput = {
    AND?: OAuthAccountScalarWhereInput | OAuthAccountScalarWhereInput[]
    OR?: OAuthAccountScalarWhereInput[]
    NOT?: OAuthAccountScalarWhereInput | OAuthAccountScalarWhereInput[]
    id?: StringFilter<"OAuthAccount"> | string
    userId?: StringFilter<"OAuthAccount"> | string
    provider?: EnumOAuthProviderFilter<"OAuthAccount"> | $Enums.OAuthProvider
    providerAccountId?: StringFilter<"OAuthAccount"> | string
    accessTokenEncrypted?: StringFilter<"OAuthAccount"> | string
    refreshTokenEncrypted?: StringFilter<"OAuthAccount"> | string
    tokenExpiresAt?: DateTimeNullableFilter<"OAuthAccount"> | Date | string | null
    scope?: StringFilter<"OAuthAccount"> | string
    createdAt?: DateTimeFilter<"OAuthAccount"> | Date | string
    updatedAt?: DateTimeFilter<"OAuthAccount"> | Date | string
  }

  export type YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutUserInput = {
    where: YoutubeChannelSubscriptionWhereUniqueInput
    update: XOR<YoutubeChannelSubscriptionUpdateWithoutUserInput, YoutubeChannelSubscriptionUncheckedUpdateWithoutUserInput>
    create: XOR<YoutubeChannelSubscriptionCreateWithoutUserInput, YoutubeChannelSubscriptionUncheckedCreateWithoutUserInput>
  }

  export type YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutUserInput = {
    where: YoutubeChannelSubscriptionWhereUniqueInput
    data: XOR<YoutubeChannelSubscriptionUpdateWithoutUserInput, YoutubeChannelSubscriptionUncheckedUpdateWithoutUserInput>
  }

  export type YoutubeChannelSubscriptionUpdateManyWithWhereWithoutUserInput = {
    where: YoutubeChannelSubscriptionScalarWhereInput
    data: XOR<YoutubeChannelSubscriptionUpdateManyMutationInput, YoutubeChannelSubscriptionUncheckedUpdateManyWithoutUserInput>
  }

  export type YoutubeChannelSubscriptionScalarWhereInput = {
    AND?: YoutubeChannelSubscriptionScalarWhereInput | YoutubeChannelSubscriptionScalarWhereInput[]
    OR?: YoutubeChannelSubscriptionScalarWhereInput[]
    NOT?: YoutubeChannelSubscriptionScalarWhereInput | YoutubeChannelSubscriptionScalarWhereInput[]
    id?: StringFilter<"YoutubeChannelSubscription"> | string
    userId?: StringFilter<"YoutubeChannelSubscription"> | string
    channelId?: StringFilter<"YoutubeChannelSubscription"> | string
    subscriptionStatus?: EnumSubscriptionStatusFilter<"YoutubeChannelSubscription"> | $Enums.SubscriptionStatus
    subscribedAt?: DateTimeNullableFilter<"YoutubeChannelSubscription"> | Date | string | null
    lastSeenAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    createdAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeChannelSubscription"> | Date | string
  }

  export type UserCreateWithoutOauthAccountsInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: YoutubeChannelSubscriptionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutOauthAccountsInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: YoutubeChannelSubscriptionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutOauthAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOauthAccountsInput, UserUncheckedCreateWithoutOauthAccountsInput>
  }

  export type UserUpsertWithoutOauthAccountsInput = {
    update: XOR<UserUpdateWithoutOauthAccountsInput, UserUncheckedUpdateWithoutOauthAccountsInput>
    create: XOR<UserCreateWithoutOauthAccountsInput, UserUncheckedCreateWithoutOauthAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOauthAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOauthAccountsInput, UserUncheckedUpdateWithoutOauthAccountsInput>
  }

  export type UserUpdateWithoutOauthAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: YoutubeChannelSubscriptionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutOauthAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: YoutubeChannelSubscriptionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type YoutubeChannelSubscriptionCreateWithoutChannelInput = {
    id?: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSubscriptionsInput
  }

  export type YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput = {
    id?: string
    userId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelSubscriptionCreateOrConnectWithoutChannelInput = {
    where: YoutubeChannelSubscriptionWhereUniqueInput
    create: XOR<YoutubeChannelSubscriptionCreateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput>
  }

  export type YoutubeChannelSubscriptionCreateManyChannelInputEnvelope = {
    data: YoutubeChannelSubscriptionCreateManyChannelInput | YoutubeChannelSubscriptionCreateManyChannelInput[]
    skipDuplicates?: boolean
  }

  export type YoutubeVideoCreateWithoutChannelInput = {
    id?: string
    youtubeVideoId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    jobExecutions?: JobExecutionCreateNestedManyWithoutVideoInput
  }

  export type YoutubeVideoUncheckedCreateWithoutChannelInput = {
    id?: string
    youtubeVideoId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    jobExecutions?: JobExecutionUncheckedCreateNestedManyWithoutVideoInput
  }

  export type YoutubeVideoCreateOrConnectWithoutChannelInput = {
    where: YoutubeVideoWhereUniqueInput
    create: XOR<YoutubeVideoCreateWithoutChannelInput, YoutubeVideoUncheckedCreateWithoutChannelInput>
  }

  export type YoutubeVideoCreateManyChannelInputEnvelope = {
    data: YoutubeVideoCreateManyChannelInput | YoutubeVideoCreateManyChannelInput[]
    skipDuplicates?: boolean
  }

  export type YoutubeChannelSubscriptionUpsertWithWhereUniqueWithoutChannelInput = {
    where: YoutubeChannelSubscriptionWhereUniqueInput
    update: XOR<YoutubeChannelSubscriptionUpdateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedUpdateWithoutChannelInput>
    create: XOR<YoutubeChannelSubscriptionCreateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedCreateWithoutChannelInput>
  }

  export type YoutubeChannelSubscriptionUpdateWithWhereUniqueWithoutChannelInput = {
    where: YoutubeChannelSubscriptionWhereUniqueInput
    data: XOR<YoutubeChannelSubscriptionUpdateWithoutChannelInput, YoutubeChannelSubscriptionUncheckedUpdateWithoutChannelInput>
  }

  export type YoutubeChannelSubscriptionUpdateManyWithWhereWithoutChannelInput = {
    where: YoutubeChannelSubscriptionScalarWhereInput
    data: XOR<YoutubeChannelSubscriptionUpdateManyMutationInput, YoutubeChannelSubscriptionUncheckedUpdateManyWithoutChannelInput>
  }

  export type YoutubeVideoUpsertWithWhereUniqueWithoutChannelInput = {
    where: YoutubeVideoWhereUniqueInput
    update: XOR<YoutubeVideoUpdateWithoutChannelInput, YoutubeVideoUncheckedUpdateWithoutChannelInput>
    create: XOR<YoutubeVideoCreateWithoutChannelInput, YoutubeVideoUncheckedCreateWithoutChannelInput>
  }

  export type YoutubeVideoUpdateWithWhereUniqueWithoutChannelInput = {
    where: YoutubeVideoWhereUniqueInput
    data: XOR<YoutubeVideoUpdateWithoutChannelInput, YoutubeVideoUncheckedUpdateWithoutChannelInput>
  }

  export type YoutubeVideoUpdateManyWithWhereWithoutChannelInput = {
    where: YoutubeVideoScalarWhereInput
    data: XOR<YoutubeVideoUpdateManyMutationInput, YoutubeVideoUncheckedUpdateManyWithoutChannelInput>
  }

  export type YoutubeVideoScalarWhereInput = {
    AND?: YoutubeVideoScalarWhereInput | YoutubeVideoScalarWhereInput[]
    OR?: YoutubeVideoScalarWhereInput[]
    NOT?: YoutubeVideoScalarWhereInput | YoutubeVideoScalarWhereInput[]
    id?: StringFilter<"YoutubeVideo"> | string
    youtubeVideoId?: StringFilter<"YoutubeVideo"> | string
    channelId?: StringFilter<"YoutubeVideo"> | string
    title?: StringFilter<"YoutubeVideo"> | string
    description?: StringFilter<"YoutubeVideo"> | string
    thumbnailUrl?: StringFilter<"YoutubeVideo"> | string
    publishedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    durationSeconds?: IntFilter<"YoutubeVideo"> | number
    canonicalUrl?: StringFilter<"YoutubeVideo"> | string
    isLive?: BoolNullableFilter<"YoutubeVideo"> | boolean | null
    isPremiere?: BoolNullableFilter<"YoutubeVideo"> | boolean | null
    detectedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFilter<"YoutubeVideo"> | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFilter<"YoutubeVideo"> | $Enums.ProcessingLifecycleStatus
    analysisSummary?: StringNullableFilter<"YoutubeVideo"> | string | null
    analysisTopicsJson?: JsonNullableFilter<"YoutubeVideo">
    analysisClassificationJson?: JsonNullableFilter<"YoutubeVideo">
    analysisRelevanceScore?: FloatNullableFilter<"YoutubeVideo"> | number | null
    analysisSignalsJson?: JsonNullableFilter<"YoutubeVideo">
    analysisError?: StringNullableFilter<"YoutubeVideo"> | string | null
    analyzedAt?: DateTimeNullableFilter<"YoutubeVideo"> | Date | string | null
    createdAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
    updatedAt?: DateTimeFilter<"YoutubeVideo"> | Date | string
  }

  export type UserCreateWithoutSubscriptionsInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    oauthAccounts?: OAuthAccountCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    email: string
    name: string
    avatarUrl?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    oauthAccounts?: OAuthAccountUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSubscriptionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
  }

  export type YoutubeChannelCreateWithoutSubscriptionsInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    videos?: YoutubeVideoCreateNestedManyWithoutChannelInput
  }

  export type YoutubeChannelUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    videos?: YoutubeVideoUncheckedCreateNestedManyWithoutChannelInput
  }

  export type YoutubeChannelCreateOrConnectWithoutSubscriptionsInput = {
    where: YoutubeChannelWhereUniqueInput
    create: XOR<YoutubeChannelCreateWithoutSubscriptionsInput, YoutubeChannelUncheckedCreateWithoutSubscriptionsInput>
  }

  export type UserUpsertWithoutSubscriptionsInput = {
    update: XOR<UserUpdateWithoutSubscriptionsInput, UserUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSubscriptionsInput, UserUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type UserUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthAccounts?: OAuthAccountUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthAccounts?: OAuthAccountUncheckedUpdateManyWithoutUserNestedInput
  }

  export type YoutubeChannelUpsertWithoutSubscriptionsInput = {
    update: XOR<YoutubeChannelUpdateWithoutSubscriptionsInput, YoutubeChannelUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<YoutubeChannelCreateWithoutSubscriptionsInput, YoutubeChannelUncheckedCreateWithoutSubscriptionsInput>
    where?: YoutubeChannelWhereInput
  }

  export type YoutubeChannelUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: YoutubeChannelWhereInput
    data: XOR<YoutubeChannelUpdateWithoutSubscriptionsInput, YoutubeChannelUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type YoutubeChannelUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    videos?: YoutubeVideoUpdateManyWithoutChannelNestedInput
  }

  export type YoutubeChannelUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    videos?: YoutubeVideoUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type YoutubeChannelCreateWithoutVideosInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: YoutubeChannelSubscriptionCreateNestedManyWithoutChannelInput
  }

  export type YoutubeChannelUncheckedCreateWithoutVideosInput = {
    id?: string
    youtubeChannelId: string
    title: string
    handle?: string | null
    isActive?: boolean
    lastSyncedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: YoutubeChannelSubscriptionUncheckedCreateNestedManyWithoutChannelInput
  }

  export type YoutubeChannelCreateOrConnectWithoutVideosInput = {
    where: YoutubeChannelWhereUniqueInput
    create: XOR<YoutubeChannelCreateWithoutVideosInput, YoutubeChannelUncheckedCreateWithoutVideosInput>
  }

  export type JobExecutionCreateWithoutVideoInput = {
    id?: string
    externalJobId: string
    jobType: $Enums.JobType
    status?: $Enums.JobExecutionStatus
    attemptCount?: number
    traceId: string
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    finishedAt?: Date | string | null
  }

  export type JobExecutionUncheckedCreateWithoutVideoInput = {
    id?: string
    externalJobId: string
    jobType: $Enums.JobType
    status?: $Enums.JobExecutionStatus
    attemptCount?: number
    traceId: string
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    finishedAt?: Date | string | null
  }

  export type JobExecutionCreateOrConnectWithoutVideoInput = {
    where: JobExecutionWhereUniqueInput
    create: XOR<JobExecutionCreateWithoutVideoInput, JobExecutionUncheckedCreateWithoutVideoInput>
  }

  export type JobExecutionCreateManyVideoInputEnvelope = {
    data: JobExecutionCreateManyVideoInput | JobExecutionCreateManyVideoInput[]
    skipDuplicates?: boolean
  }

  export type YoutubeChannelUpsertWithoutVideosInput = {
    update: XOR<YoutubeChannelUpdateWithoutVideosInput, YoutubeChannelUncheckedUpdateWithoutVideosInput>
    create: XOR<YoutubeChannelCreateWithoutVideosInput, YoutubeChannelUncheckedCreateWithoutVideosInput>
    where?: YoutubeChannelWhereInput
  }

  export type YoutubeChannelUpdateToOneWithWhereWithoutVideosInput = {
    where?: YoutubeChannelWhereInput
    data: XOR<YoutubeChannelUpdateWithoutVideosInput, YoutubeChannelUncheckedUpdateWithoutVideosInput>
  }

  export type YoutubeChannelUpdateWithoutVideosInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: YoutubeChannelSubscriptionUpdateManyWithoutChannelNestedInput
  }

  export type YoutubeChannelUncheckedUpdateWithoutVideosInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeChannelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    handle?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastSyncedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: YoutubeChannelSubscriptionUncheckedUpdateManyWithoutChannelNestedInput
  }

  export type JobExecutionUpsertWithWhereUniqueWithoutVideoInput = {
    where: JobExecutionWhereUniqueInput
    update: XOR<JobExecutionUpdateWithoutVideoInput, JobExecutionUncheckedUpdateWithoutVideoInput>
    create: XOR<JobExecutionCreateWithoutVideoInput, JobExecutionUncheckedCreateWithoutVideoInput>
  }

  export type JobExecutionUpdateWithWhereUniqueWithoutVideoInput = {
    where: JobExecutionWhereUniqueInput
    data: XOR<JobExecutionUpdateWithoutVideoInput, JobExecutionUncheckedUpdateWithoutVideoInput>
  }

  export type JobExecutionUpdateManyWithWhereWithoutVideoInput = {
    where: JobExecutionScalarWhereInput
    data: XOR<JobExecutionUpdateManyMutationInput, JobExecutionUncheckedUpdateManyWithoutVideoInput>
  }

  export type JobExecutionScalarWhereInput = {
    AND?: JobExecutionScalarWhereInput | JobExecutionScalarWhereInput[]
    OR?: JobExecutionScalarWhereInput[]
    NOT?: JobExecutionScalarWhereInput | JobExecutionScalarWhereInput[]
    id?: StringFilter<"JobExecution"> | string
    externalJobId?: StringFilter<"JobExecution"> | string
    jobType?: EnumJobTypeFilter<"JobExecution"> | $Enums.JobType
    videoId?: StringNullableFilter<"JobExecution"> | string | null
    status?: EnumJobExecutionStatusFilter<"JobExecution"> | $Enums.JobExecutionStatus
    attemptCount?: IntFilter<"JobExecution"> | number
    traceId?: StringFilter<"JobExecution"> | string
    errorMessage?: StringNullableFilter<"JobExecution"> | string | null
    createdAt?: DateTimeFilter<"JobExecution"> | Date | string
    updatedAt?: DateTimeFilter<"JobExecution"> | Date | string
    finishedAt?: DateTimeNullableFilter<"JobExecution"> | Date | string | null
  }

  export type YoutubeVideoCreateWithoutJobExecutionsInput = {
    id?: string
    youtubeVideoId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    channel: YoutubeChannelCreateNestedOneWithoutVideosInput
  }

  export type YoutubeVideoUncheckedCreateWithoutJobExecutionsInput = {
    id?: string
    youtubeVideoId: string
    channelId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeVideoCreateOrConnectWithoutJobExecutionsInput = {
    where: YoutubeVideoWhereUniqueInput
    create: XOR<YoutubeVideoCreateWithoutJobExecutionsInput, YoutubeVideoUncheckedCreateWithoutJobExecutionsInput>
  }

  export type YoutubeVideoUpsertWithoutJobExecutionsInput = {
    update: XOR<YoutubeVideoUpdateWithoutJobExecutionsInput, YoutubeVideoUncheckedUpdateWithoutJobExecutionsInput>
    create: XOR<YoutubeVideoCreateWithoutJobExecutionsInput, YoutubeVideoUncheckedCreateWithoutJobExecutionsInput>
    where?: YoutubeVideoWhereInput
  }

  export type YoutubeVideoUpdateToOneWithWhereWithoutJobExecutionsInput = {
    where?: YoutubeVideoWhereInput
    data: XOR<YoutubeVideoUpdateWithoutJobExecutionsInput, YoutubeVideoUncheckedUpdateWithoutJobExecutionsInput>
  }

  export type YoutubeVideoUpdateWithoutJobExecutionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channel?: YoutubeChannelUpdateOneRequiredWithoutVideosNestedInput
  }

  export type YoutubeVideoUncheckedUpdateWithoutJobExecutionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OAuthAccountCreateManyUserInput = {
    id?: string
    provider: $Enums.OAuthProvider
    providerAccountId: string
    accessTokenEncrypted: string
    refreshTokenEncrypted: string
    tokenExpiresAt?: Date | string | null
    scope: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelSubscriptionCreateManyUserInput = {
    id?: string
    channelId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OAuthAccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OAuthAccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OAuthAccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOAuthProviderFieldUpdateOperationsInput | $Enums.OAuthProvider
    providerAccountId?: StringFieldUpdateOperationsInput | string
    accessTokenEncrypted?: StringFieldUpdateOperationsInput | string
    refreshTokenEncrypted?: StringFieldUpdateOperationsInput | string
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    scope?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    channel?: YoutubeChannelUpdateOneRequiredWithoutSubscriptionsNestedInput
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    channelId?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionCreateManyChannelInput = {
    id?: string
    userId: string
    subscriptionStatus: $Enums.SubscriptionStatus
    subscribedAt?: Date | string | null
    lastSeenAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeVideoCreateManyChannelInput = {
    id?: string
    youtubeVideoId: string
    title: string
    description: string
    thumbnailUrl: string
    publishedAt: Date | string
    durationSeconds: number
    canonicalUrl: string
    isLive?: boolean | null
    isPremiere?: boolean | null
    detectedAt?: Date | string
    analysisStatus?: $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: $Enums.ProcessingLifecycleStatus
    analysisSummary?: string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: string | null
    analyzedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type YoutubeChannelSubscriptionUpdateWithoutChannelInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSubscriptionsNestedInput
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateWithoutChannelInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeChannelSubscriptionUncheckedUpdateManyWithoutChannelInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    subscriptionStatus?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    subscribedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type YoutubeVideoUpdateWithoutChannelInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    jobExecutions?: JobExecutionUpdateManyWithoutVideoNestedInput
  }

  export type YoutubeVideoUncheckedUpdateWithoutChannelInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    jobExecutions?: JobExecutionUncheckedUpdateManyWithoutVideoNestedInput
  }

  export type YoutubeVideoUncheckedUpdateManyWithoutChannelInput = {
    id?: StringFieldUpdateOperationsInput | string
    youtubeVideoId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: StringFieldUpdateOperationsInput | string
    publishedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    durationSeconds?: IntFieldUpdateOperationsInput | number
    canonicalUrl?: StringFieldUpdateOperationsInput | string
    isLive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    isPremiere?: NullableBoolFieldUpdateOperationsInput | boolean | null
    detectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    analysisStatus?: EnumVideoAnalysisStatusFieldUpdateOperationsInput | $Enums.VideoAnalysisStatus
    processingLifecycleStatus?: EnumProcessingLifecycleStatusFieldUpdateOperationsInput | $Enums.ProcessingLifecycleStatus
    analysisSummary?: NullableStringFieldUpdateOperationsInput | string | null
    analysisTopicsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisClassificationJson?: NullableJsonNullValueInput | InputJsonValue
    analysisRelevanceScore?: NullableFloatFieldUpdateOperationsInput | number | null
    analysisSignalsJson?: NullableJsonNullValueInput | InputJsonValue
    analysisError?: NullableStringFieldUpdateOperationsInput | string | null
    analyzedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JobExecutionCreateManyVideoInput = {
    id?: string
    externalJobId: string
    jobType: $Enums.JobType
    status?: $Enums.JobExecutionStatus
    attemptCount?: number
    traceId: string
    errorMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    finishedAt?: Date | string | null
  }

  export type JobExecutionUpdateWithoutVideoInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobExecutionUncheckedUpdateWithoutVideoInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobExecutionUncheckedUpdateManyWithoutVideoInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalJobId?: StringFieldUpdateOperationsInput | string
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    status?: EnumJobExecutionStatusFieldUpdateOperationsInput | $Enums.JobExecutionStatus
    attemptCount?: IntFieldUpdateOperationsInput | number
    traceId?: StringFieldUpdateOperationsInput | string
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}