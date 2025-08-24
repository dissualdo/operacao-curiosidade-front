/**
 * Represents a filter for querying users, aligned with backend GetUserFilterDto.
 */
export interface UserFilterDto {
  /** User identifier (optional). */
  id?: number;

  /** User's email address (optional). */
  email?: string;

  /** Login identifier (optional). */
  login?: string;

  /** Full name or display name (optional). */
  userName?: string;

  /** Is Active (optional). */
  isActive?: boolean;
 
  /** Password (optional, usually only used for auth flows). */
  password?: string;

  /** The number of items to be retrieved per page. Defaults to 10. */
  itensQuantity?: number;

  /** The current page number for pagination. Defaults to 1. */
  currentPage?: number;
}
