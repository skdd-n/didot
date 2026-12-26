import { sql } from 'drizzle-orm';
import { boolean, index, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { user } from './auth-schema';

export * from './auth-schema';

export const taskLists = pgTable(
    'tasklists',
    {
        id: uuid()
            .primaryKey()
            .default(sql`uuidv7()`),
        ownerId: text('owner_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        title: text().notNull(),
        icon: text().notNull().default('square-list'),
        color: text().notNull().default('gray'),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true })
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),
    },
    (table) => [index('tasklists_owner_id_idx').on(table.ownerId)]
);

export const tasks = pgTable(
    'tasks',
    {
        id: uuid()
            .primaryKey()
            .default(sql`uuidv7()`),
        userId: text('user_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        taskListId: uuid('task_list_id').references(() => taskLists.id, { onDelete: 'set null' }),
        title: text().notNull(),
        done: boolean().notNull().default(false),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true })
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),
    },
    (table) => [
        index('tasks_user_id_idx').on(table.userId),
        index('tasks_task_list_id_idx').on(table.taskListId),
    ]
);
