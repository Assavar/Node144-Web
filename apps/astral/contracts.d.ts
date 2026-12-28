// Design boundaries only. No clients, providers or personal data in this build.
export type Subject = string
export type Capability = 'moment.personalized' | 'charts.save' | 'preferences.save'

export interface Identity {
  currentSubject(): Promise<Subject | null>
}

export interface AccessPolicy {
  allows(subject: Subject | null, feature: Capability): Promise<boolean>
}

export interface UserStorage<T> {
  read(subject: Subject): Promise<T | null>
  save(subject: Subject, value: T): Promise<void>
  erase(subject: Subject): Promise<void>
}

export interface BillingEntitlements {
  grants(subject: Subject): Promise<readonly Capability[]>
}
