import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { ContentDeleteGuards } from './content-delete.guard';
import { ContentWriteGuards } from './content-write.guard';

function contextFor(user: { active: boolean; role: string }): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ user }),
    }),
  } as unknown as ExecutionContext;
}

describe('content role guards', () => {
  const writeGuard = new ContentWriteGuards();
  const deleteGuard = new ContentDeleteGuards();

  it.each(['admin', 'administrador', 'manager', 'editor', 'user'])(
    'allows %s to write content',
    (role) => {
      expect(writeGuard.canActivate(contextFor({ active: true, role }))).toBe(
        true,
      );
    },
  );

  it.each(['admin', 'administrador', 'manager'])(
    'allows %s to delete content',
    (role) => {
      expect(deleteGuard.canActivate(contextFor({ active: true, role }))).toBe(
        true,
      );
    },
  );

  it('does not allow editors or users to delete content', () => {
    for (const role of ['editor', 'user']) {
      expect(() =>
        deleteGuard.canActivate(contextFor({ active: true, role })),
      ).toThrow(ForbiddenException);
    }
  });

  it('does not allow inactive users to mutate content', () => {
    const context = contextFor({ active: false, role: 'manager' });

    expect(() => writeGuard.canActivate(context)).toThrow(ForbiddenException);
    expect(() => deleteGuard.canActivate(context)).toThrow(ForbiddenException);
  });
});
