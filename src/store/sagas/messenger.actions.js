import { createAction } from '@reduxjs/toolkit'

// These are command actions dispatched from components/sagas to trigger
// saga workers. They do not have corresponding reducers.

// ==================== Server Management ====================
export const LoadServerList = createAction('LoadServerList')
export const ServerAdd = createAction('ServerAdd')
export const ServerDel = createAction('ServerDel')
export const ServerSetDefault = createAction('ServerSetDefault')
export const ServerToggle = createAction('ServerToggle')

// ==================== Bulletin Loading ====================
export const LoadPortalBulletin = createAction('LoadPortalBulletin')
export const RefreshPortalBulletin = createAction('RefreshPortalBulletin')
export const LoadAddressBulletin = createAction('LoadAddressBulletin')
// Pull the full bulletin chain for an address from the server, starting at
// seq1 and filling gaps (one BulletinRequest per sequence until the chain ends).
export const FetchAddressBulletinChain = createAction('FetchAddressBulletinChain')
export const LoadFollowBulletin = createAction('LoadFollowBulletin')
export const LoadBookmarkBulletin = createAction('LoadBookmarkBulletin')
export const LoadBulletin = createAction('LoadBulletin')
export const LoadBulletinDetail = createAction('LoadBulletinDetail')
export const RequestRandomBulletin = createAction('RequestRandomBulletin')
export const RequestMediaBulletin = createAction('RequestMediaBulletin')
export const VideoFeedPreload = createAction('VideoFeedPreload')
export const RequestServerAddress = createAction('RequestServerAddress')
export const RequestReplyBulletin = createAction('RequestReplyBulletin')
export const RequestTagBulletin = createAction('RequestTagBulletin')

// ==================== Avatar ====================
export const CheckAvatar = createAction('CheckAvatar')
export const SaveSelfAvatar = createAction('SaveSelfAvatar')

// ==================== File ====================
export const FetchBulletinFile = createAction('FetchBulletinFile')
export const SaveBulletinFile = createAction('SaveBulletinFile')
export const FetchPrivateChatFile = createAction('FetchPrivateChatFile')
export const FetchGroupChatFile = createAction('FetchGroupChatFile')
export const FetchChatFile = createAction('FetchChatFile')
export const SaveChatFile = createAction('SaveChatFile')

// ==================== File Resume (auto-download) ====================
export const ResumeIncompleteFiles = createAction('ResumeIncompleteFiles')
export const ResumeBulletinFiles = createAction('ResumeBulletinFiles')
export const ResumeChatFiles = createAction('ResumeChatFiles')

// ==================== Bulletin Publish ====================
export const PublishBulletin = createAction('PublishBulletin')
export const BulletinTagAdd = createAction('BulletinTagAdd')
export const BulletinTagDel = createAction('BulletinTagDel')
export const BulletinQuoteAdd = createAction('BulletinQuoteAdd')
export const BulletinQuoteDel = createAction('BulletinQuoteDel')
export const BulletinFileAdd = createAction('BulletinFileAdd')
export const BulletinFileDel = createAction('BulletinFileDel')
export const BulletinReply = createAction('BulletinReply')
export const BulletinQuote = createAction('BulletinQuote')
export const BulletinMarkToggle = createAction('BulletinMarkToggle')

// ==================== Bulletin Local ====================
export const UploadBulletin = createAction('UploadBulletin')

// ==================== Session ====================
export const LoadSessionList = createAction('LoadSessionList')
export const LoadCurrentSession = createAction('LoadCurrentSession')

// ==================== File Send ====================
export const SendFile = createAction('SendFile')

// ==================== Chat ====================
export const SendContent = createAction('SendContent')
export const ShowForwardBulletin = createAction('ShowForwardBulletin')
export const ForwardBulletin = createAction('ForwardBulletin')

// ==================== Group Compose ====================
export const ComposeMemberAdd = createAction('ComposeMemberAdd')
export const ComposeMemberDel = createAction('ComposeMemberDel')

// ==================== Group Management ====================
export const CreateGroup = createAction('CreateGroup')
export const DeleteGroup = createAction('DeleteGroup')
export const ClearGroupData = createAction('ClearGroupData')
export const AcceptGroupRequest = createAction('AcceptGroupRequest')
export const RejectGroupRequest = createAction('RejectGroupRequest')

// ==================== Account (UserSaga) ====================
export const AccountAdd = createAction('AccountAdd')
export const AccountDel = createAction('AccountDel')

// ==================== Contact (UserSaga) ====================
export const LoadContactList = createAction('LoadContactList')
export const ContactAdd = createAction('ContactAdd')
export const ContactDel = createAction('ContactDel')
export const ContactToggleIsFollow = createAction('ContactToggleIsFollow')
export const ContactToggleIsFriend = createAction('ContactToggleIsFriend')

