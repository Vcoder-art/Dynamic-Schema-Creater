export {};

declare global {
    interface Array<T> {
        group<K extends keyof T> (
            key: K,
            callback?:(item: T) => boolean
        ):Record<string,T[]>
    }
}