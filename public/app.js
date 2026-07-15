const runtimeStatus = document.querySelector("#runtimeStatus");
const form = document.querySelector("#walletForm");
const userIdInput = document.querySelector("#userId");
const balanceInput = document.querySelector("#balance");
const submitButton = document.querySelector("#submitButton");
const result = document.querySelector("#result");
const walletClearForm = document.querySelector("#walletClearForm");
const clearWalletUserIdInput = document.querySelector("#clearWalletUserId");
const clearWalletButton = document.querySelector("#clearWalletButton");
const directoryItems = Array.from(document.querySelectorAll(".directory-item"));
const toolPanels = Array.from(document.querySelectorAll(".tool-panel"));
const subtabButtons = Array.from(document.querySelectorAll(".subtab-button"));
const subtabPanels = Array.from(document.querySelectorAll(".subtab-panel"));
const userToolButtons = Array.from(document.querySelectorAll("[data-user-tab]"));
const userToolPanels = Array.from(document.querySelectorAll("[data-user-panel]"));
const userToolPanelIds = new Set(userToolPanels.map((panel) => panel.dataset.userPanel));
const streamerToolButtons = Array.from(document.querySelectorAll("[data-streamer-tab]"));
const streamerToolPanels = Array.from(document.querySelectorAll("[data-streamer-panel]"));
const streamerToolPanelIds = new Set(streamerToolPanels.map((panel) => panel.dataset.streamerPanel));
const toolToolButtons = Array.from(document.querySelectorAll("[data-tool-tab]"));
const toolToolPanels = Array.from(document.querySelectorAll("[data-tool-panel]"));
const toolToolPanelIds = new Set(toolToolPanels.map((panel) => panel.dataset.toolPanel));
const sayhiQueryForm = document.querySelector("#sayhiQueryForm");
const sayhiQueryUserIdInput = document.querySelector("#sayhiQueryUserId");
const querySayhiButton = document.querySelector("#querySayhiButton");
const sayhiQueryResult = document.querySelector("#sayhiQueryResult");
const deleteSayhiForm = document.querySelector("#deleteSayhiForm");
const deleteSayhiUserIdInput = document.querySelector("#deleteSayhiUserId");
const deleteSayhiButton = document.querySelector("#deleteSayhiButton");
const deleteSayhiResult = document.querySelector("#deleteSayhiResult");
const memberSubscriptionForm = document.querySelector("#memberSubscriptionForm");
const memberUserIdInput = document.querySelector("#memberUserId");
const memberDurationInput = document.querySelector("#memberDuration");
const memberSubscriptionButton = document.querySelector("#memberSubscriptionButton");
const memberSubscriptionResult = document.querySelector("#memberSubscriptionResult");
const deleteUserQueryForm = document.querySelector("#deleteUserQueryForm");
const deleteUserLookupInput = document.querySelector("#deleteUserLookup");
const deleteUserQueryButton = document.querySelector("#deleteUserQueryButton");
const deleteUserCandidatesResult = document.querySelector("#deleteUserCandidatesResult");
const deleteUserDeleteForm = document.querySelector("#deleteUserDeleteForm");
const deleteUserDeleteButton = document.querySelector("#deleteUserDeleteButton");
const deleteUserResult = document.querySelector("#deleteUserResult");
const deleteStreamerForm = document.querySelector("#deleteStreamerForm");
const deleteStreamerIdentifierInput = document.querySelector("#deleteStreamerIdentifier");
const deleteStreamerButton = document.querySelector("#deleteStreamerButton");
const deleteStreamerResult = document.querySelector("#deleteStreamerResult");
const deleteStreamerInterviewVideoForm = document.querySelector("#deleteStreamerInterviewVideoForm");
const deleteStreamerInterviewVideoIdentifierInput = document.querySelector("#deleteStreamerInterviewVideoIdentifier");
const deleteStreamerInterviewVideoButton = document.querySelector("#deleteStreamerInterviewVideoButton");
const deleteStreamerInterviewVideoResult = document.querySelector("#deleteStreamerInterviewVideoResult");
const sayhiCountForm = document.querySelector("#sayhiCountForm");
const sayhiCountUserIdInput = document.querySelector("#sayhiCountUserId");
const sayhiCountInput = document.querySelector("#sayhiCount");
const sayhiCountButton = document.querySelector("#sayhiCountButton");
const sayhiCountResult = document.querySelector("#sayhiCountResult");
const iosPackageForm = document.querySelector("#iosPackageForm");
const iosPackageAppNameInput = document.querySelector("#iosPackageAppName");
const iosPackageButton = document.querySelector("#iosPackageButton");
const iosPackageResult = document.querySelector("#iosPackageResult");
const videoInviteCardForm = document.querySelector("#videoInviteCardForm");
const inviteCardUserIdInput = document.querySelector("#inviteCardUserId");
const inviteCardStreamerIdInput = document.querySelector("#inviteCardStreamerId");
const inviteCardStreamerTokenInput = document.querySelector("#inviteCardStreamerToken");
const videoInviteCardButton = document.querySelector("#videoInviteCardButton");
const videoInviteCardResult = document.querySelector("#videoInviteCardResult");
const fakeVideoInviteCardForm = document.querySelector("#fakeVideoInviteCardForm");
const fakeVideoUserUuidInput = document.querySelector("#fakeVideoUserUuid");
const fakeVideoStreamerUuidInput = document.querySelector("#fakeVideoStreamerUuid");
const fakeVideoInviteCardButton = document.querySelector("#fakeVideoInviteCardButton");
const fakeVideoInviteCardResult = document.querySelector("#fakeVideoInviteCardResult");
const fakeVideoBehaviorDeleteForm = document.querySelector("#fakeVideoBehaviorDeleteForm");
const fakeVideoBehaviorUserIdInput = document.querySelector("#fakeVideoBehaviorUserId");
const fakeVideoBehaviorDeleteButton = document.querySelector("#fakeVideoBehaviorDeleteButton");
const fakeVideoBehaviorDeleteResult = document.querySelector("#fakeVideoBehaviorDeleteResult");
const sendTextMessageForm = document.querySelector("#sendTextMessageForm");
const sendMessageFromUuidInput = document.querySelector("#sendMessageFromUuid");
const sendMessageToUuidInput = document.querySelector("#sendMessageToUuid");
const sendMessageConversationTypeInput = document.querySelector("#sendMessageConversationType");
const sendMessageTextInput = document.querySelector("#sendMessageText");
const sendTextMessageButton = document.querySelector("#sendTextMessageButton");
const sendTextMessageResult = document.querySelector("#sendTextMessageResult");
const batchCreateConversationForm = document.querySelector("#batchCreateConversationForm");
const batchConversationToUuidInput = document.querySelector("#batchConversationToUuid");
const batchConversationCountInput = document.querySelector("#batchConversationCount");
const batchCreateConversationButton = document.querySelector("#batchCreateConversationButton");
const batchCreateConversationResult = document.querySelector("#batchCreateConversationResult");
const freeOneMinuteCallForm = document.querySelector("#freeOneMinuteCallForm");
const freeOneMinuteUserIdInput = document.querySelector("#freeOneMinuteUserId");
const freeOneMinuteButton = document.querySelector("#freeOneMinuteButton");
const freeOneMinuteResult = document.querySelector("#freeOneMinuteResult");
const streamerPpvAuditForm = document.querySelector("#streamerPpvAuditForm");
const streamerPpvUserIdInput = document.querySelector("#streamerPpvUserId");
const streamerPpvStatusSelect = document.querySelector("#streamerPpvStatus");
const streamerPpvCountInput = document.querySelector("#streamerPpvCount");
const streamerPpvAuditButton = document.querySelector("#streamerPpvAuditButton");
const streamerPpvAuditResult = document.querySelector("#streamerPpvAuditResult");
const streamerFacelivenessCountForm = document.querySelector("#streamerFacelivenessCountForm");
const streamerFacelivenessUserIdInput = document.querySelector("#streamerFacelivenessUserId");
const streamerFacelivenessCountInput = document.querySelector("#streamerFacelivenessCountValue");
const streamerFacelivenessCountButton = document.querySelector("#streamerFacelivenessCountButton");
const streamerFacelivenessCountResult = document.querySelector("#streamerFacelivenessCountResult");
const streamerAuditStatusForm = document.querySelector("#streamerAuditStatusForm");
const streamerAuditStatusUserIdInput = document.querySelector("#streamerAuditStatusUserId");
const streamerAuditStatusSelect = document.querySelector("#streamerAuditStatusValue");
const streamerAuditStatusButton = document.querySelector("#streamerAuditStatusButton");
const streamerAuditStatusResult = document.querySelector("#streamerAuditStatusResult");
const auditStatusForm = document.querySelector("#auditStatusForm");
const auditAppNameInput = document.querySelector("#auditAppName");
const auditedAtSelect = document.querySelector("#auditedAt");
const auditStatusButton = document.querySelector("#auditStatusButton");
const auditStatusResult = document.querySelector("#auditStatusResult");
const testDataQueryForm = document.querySelector("#testDataQueryForm");
const testDataSqlInput = document.querySelector("#testDataSql");
const testDataQueryButton = document.querySelector("#testDataQueryButton");
const testDataQueryResult = document.querySelector("#testDataQueryResult");
const anchorPasswordForm = document.querySelector("#anchorPasswordForm");
const anchorPasswordUserIdInput = document.querySelector("#anchorPasswordUserId");
const anchorPasswordButton = document.querySelector("#anchorPasswordButton");
const anchorPasswordResult = document.querySelector("#anchorPasswordResult");

let runtimeConfig = null;
let deleteUserCandidateState = {
  clientId: "",
  users: []
};

const defaultUserToolPanelId = "walletOperation";
const defaultStreamerToolPanelId = "deleteStreamer";
const defaultToolToolPanelId = "iosPackageStatus";
const userToolRoutes = {
  walletOperation: "walletOperation",
  memberSubscription: "memberSubscription",
  deleteUser: "deleteUser",
  sayhiData: "sayhiData",
  sendMessage: "sendMessage"
};
const streamerToolRoutes = {
  deleteStreamer: "deleteStreamer",
  deleteStreamerInterviewVideo: "deleteStreamerInterviewVideo",
  videoInviteCard: "videoInviteCard",
  fakeVideoInviteCard: "fakeVideoInviteCard",
  freeOneMinuteCall: "freeOneMinuteCall",
  streamerPpvAudit: "streamerPpvAudit",
  streamerFacelivenessCount: "streamerFacelivenessCount",
  streamerAuditStatus: "streamerAuditStatus",
  anchorPassword: "anchorPassword"
};
const toolToolRoutes = {
  iosPackageStatus: "iosPackageStatus",
  auditStatus: "auditStatus",
  testDataQuery: "testDataQuery"
};

function setDirectoryActive(tabId) {
  for (const item of directoryItems) {
    const isActive = item.dataset.tab === tabId;
    item.classList.toggle("active", isActive);

    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  }
}

function clearChildNavigation(except = "") {
  const groups = [
    { name: "user", buttons: userToolButtons },
    { name: "streamer", buttons: streamerToolButtons },
    { name: "tool", buttons: toolToolButtons }
  ];

  for (const group of groups) {
    if (group.name === except) {
      continue;
    }

    for (const button of group.buttons) {
      button.classList.remove("active");
      button.setAttribute("aria-selected", "false");
    }
  }
}

function activateGroupedTool(options) {
  const nextPanelId = options.panelIds.has(options.panelId) ? options.panelId : options.defaultPanelId;

  setDirectoryActive(options.parentTabId);
  clearChildNavigation(options.groupName);

  for (const button of options.buttons) {
    const isActive = button.dataset[options.tabDataset] === nextPanelId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  }

  for (const panel of toolPanels) {
    panel.classList.toggle("active", panel.dataset[options.panelDataset] === nextPanelId);
  }
}

function activateTab(tabId) {
  const nextTabId = toolPanels.some((panel) => panel.dataset.panel === tabId) ? tabId : "walletOperation";

  setDirectoryActive(nextTabId);

  for (const panel of toolPanels) {
    panel.classList.toggle("active", panel.dataset.panel === nextTabId);
  }

  clearChildNavigation();
}

function activateUserTool(panelId = defaultUserToolPanelId) {
  activateGroupedTool({
    groupName: "user",
    parentTabId: "userTools",
    panelId,
    defaultPanelId: defaultUserToolPanelId,
    panelIds: userToolPanelIds,
    buttons: userToolButtons,
    tabDataset: "userTab",
    panelDataset: "userPanel"
  });
}

function activateStreamerTool(panelId = defaultStreamerToolPanelId) {
  activateGroupedTool({
    groupName: "streamer",
    parentTabId: "streamerTools",
    panelId,
    defaultPanelId: defaultStreamerToolPanelId,
    panelIds: streamerToolPanelIds,
    buttons: streamerToolButtons,
    tabDataset: "streamerTab",
    panelDataset: "streamerPanel"
  });
}

function activateToolTool(panelId = defaultToolToolPanelId) {
  activateGroupedTool({
    groupName: "tool",
    parentTabId: "toolTools",
    panelId,
    defaultPanelId: defaultToolToolPanelId,
    panelIds: toolToolPanelIds,
    buttons: toolToolButtons,
    tabDataset: "toolTab",
    panelDataset: "toolPanel"
  });
}

function activateRoute(hash) {
  const route = hash.replace("#", "");
  const sayhiSubtabId = route.startsWith("sayhiData-") ? route.replace("sayhiData-", "") : "";
  const walletSubtabId = route.startsWith("walletOperation-") ? route.replace("walletOperation-", "") : "";
  const fakeVideoSubtabId = route.startsWith("fakeVideoInviteCard-") ? route.replace("fakeVideoInviteCard-", "") : "";
  const sendMessageSubtabId = route.startsWith("sendMessage-") ? route.replace("sendMessage-", "") : "";

  if (!route || route === "userTools") {
    activateUserTool();
    activateSubtab("addWalletCoins");
    return;
  }

  if (route === "streamerTools") {
    activateStreamerTool();
    return;
  }

  if (route === "toolTools") {
    activateToolTool();
    return;
  }

  if (fakeVideoSubtabId) {
    activateStreamerTool("fakeVideoInviteCard");
    activateSubtab(fakeVideoSubtabId);
    return;
  }

  if (streamerToolRoutes[route]) {
    activateStreamerTool(streamerToolRoutes[route]);

    if (route === "fakeVideoInviteCard") {
      activateSubtab("sendFakeVideoInviteCard");
    }

    return;
  }

  if (walletSubtabId) {
    activateUserTool("walletOperation");
    activateSubtab(walletSubtabId);
    return;
  }

  if (sayhiSubtabId) {
    activateUserTool("sayhiData");
    activateSubtab(sayhiSubtabId);
    return;
  }

  if (sendMessageSubtabId) {
    activateUserTool("sendMessage");
    activateSubtab(sendMessageSubtabId);
    return;
  }

  if (userToolRoutes[route]) {
    activateUserTool(userToolRoutes[route]);

    if (route === "walletOperation") {
      activateSubtab("addWalletCoins");
      return;
    }

    if (route === "sayhiData") {
      activateSubtab("querySayhi");
      return;
    }

    if (route === "sendMessage") {
      activateSubtab("sendTextMessage");
    }

    return;
  }

  if (toolToolRoutes[route]) {
    activateToolTool(toolToolRoutes[route]);
    return;
  }

  activateTab(route);

  if (route === "walletOperation") {
    activateSubtab("addWalletCoins");
    return;
  }

  if (route === "sayhiData") {
    activateSubtab("querySayhi");
    return;
  }

  if (route === "sendMessage") {
    activateSubtab("sendTextMessage");
  }
}

function setStatus(text, state) {
  runtimeStatus.textContent = text;
  runtimeStatus.className = `status ${state}`;
}

function activateSubtab(subtabId) {
  const nextSubtabId = subtabPanels.some((panel) => panel.dataset.subtabPanel === subtabId)
    ? subtabId
    : "querySayhi";

  for (const button of subtabButtons) {
    const isActive = button.dataset.subtab === nextSubtabId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  }

  for (const panel of subtabPanels) {
    panel.classList.toggle("active", panel.dataset.subtabPanel === nextSubtabId);
  }
}

function renderError(message) {
  result.className = "empty-state message-error";
  result.textContent = message;
}

function renderActionError(container, message) {
  container.className = "empty-state query-result message-error";
  container.textContent = message;
}

function renderActionMessage(container, message, className = "message-info") {
  container.className = `empty-state query-result ${className}`;
  container.textContent = message;
}

function setButtonProgress(button, completed = 0, total = 1, label = "执行中") {
  const totalCount = Math.max(Number(total) || 1, 1);
  const completedCount = Math.min(Math.max(Number(completed) || 0, 0), totalCount);

  button.setAttribute("aria-busy", "true");
  button.textContent = `${label} ${completedCount}/${totalCount}`;
}

function resetButtonProgress(button, label) {
  button.removeAttribute("aria-busy");
  button.textContent = label;
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function parseUserIds(value) {
  const tokens = String(value ?? "")
    .split(/[,\n\r\t ，]+/)
    .map((token) => token.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    throw new Error("请输入用户id");
  }

  if (tokens.length > 200) {
    throw new Error("一次最多提交 200 个用户id");
  }

  for (const token of tokens) {
    if (!/^\d{1,32}$/.test(token)) {
      throw new Error("用户id只能包含数字，多个用户id可用逗号或换行分隔");
    }
  }

  return tokens;
}

function isValidUuid(value) {
  return /^[A-Za-z0-9_-]{1,128}$/.test(String(value ?? "").trim());
}

function createResultCell(label, value) {
  const cell = document.createElement("div");
  const labelElement = document.createElement("div");
  const valueElement = document.createElement("div");

  labelElement.className = "result-label";
  valueElement.className = "result-value";
  labelElement.textContent = label;
  valueElement.textContent = value ?? "未找到";
  cell.append(labelElement, valueElement);

  return cell;
}

function formatTableValue(value) {
  if (value === null || value === undefined || value === "") {
    return "未找到";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

function createTableCell(tagName, text, className = "") {
  const cell = document.createElement(tagName);

  cell.textContent = formatTableValue(text);

  if (className) {
    cell.className = className;
  }

  return cell;
}

function createHorizontalTable(headers, rows, className = "") {
  const wrapper = document.createElement("div");
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const headerRow = document.createElement("tr");

  wrapper.className = "data-table-wrap";
  table.className = `data-table ${className}`.trim();

  for (const header of headers) {
    headerRow.append(createTableCell("th", header));
  }

  for (const row of rows) {
    const bodyRow = document.createElement("tr");

    for (const value of row) {
      bodyRow.append(createTableCell("td", value));
    }

    tbody.append(bodyRow);
  }

  thead.append(headerRow);
  table.append(thead, tbody);
  wrapper.append(table);

  return wrapper;
}

function validateSoftDeleteLookup(value) {
  const lookup = String(value ?? "").trim();

  if (!/^[\p{L}\p{N} .:_/@+-]{1,255}$/u.test(lookup)) {
    throw new Error("用户标识只能填写用户id、uuid或client_id，长度不能超过 255");
  }

  return lookup;
}

function getSelectedDeleteUserIds() {
  return Array.from(deleteUserCandidatesResult.querySelectorAll('input[name="deleteUserIds"]:checked'))
    .map((input) => input.value);
}

function updateDeleteUserButtonState() {
  if (!deleteUserDeleteButton) {
    return;
  }

  deleteUserDeleteButton.disabled = !runtimeConfig?.configured || getSelectedDeleteUserIds().length === 0;
}

function createSoftDeleteSelectionTable(users) {
  const wrapper = document.createElement("div");
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const headerRow = document.createElement("tr");
  const headers = ["user_id", "uuid", "类型", "分类", "nickname", "email", "client_id", "app", "设备", "IP"];
  const selectAllHeader = document.createElement("th");
  const selectAllLabel = document.createElement("label");
  const selectAllCheckbox = document.createElement("input");
  const selectAllText = document.createElement("span");
  const rowCheckboxes = [];

  wrapper.className = "data-table-wrap";
  table.className = "data-table soft-delete-table";
  selectAllLabel.className = "table-checkbox-label";
  selectAllCheckbox.type = "checkbox";
  selectAllText.textContent = "全选";
  selectAllLabel.append(selectAllCheckbox, selectAllText);
  selectAllHeader.append(selectAllLabel);
  headerRow.append(selectAllHeader);

  for (const header of headers) {
    headerRow.append(createTableCell("th", header));
  }

  for (const user of users) {
    const row = document.createElement("tr");
    const checkCell = document.createElement("td");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.name = "deleteUserIds";
    checkbox.value = user.userId;
    checkbox.addEventListener("change", () => {
      const selectedCount = rowCheckboxes.filter((item) => item.checked).length;

      selectAllCheckbox.checked = selectedCount === rowCheckboxes.length;
      selectAllCheckbox.indeterminate = selectedCount > 0 && selectedCount < rowCheckboxes.length;
      updateDeleteUserButtonState();
    });
    rowCheckboxes.push(checkbox);
    checkCell.append(checkbox);
    row.append(
      checkCell,
      createTableCell("td", user.userId),
      createTableCell("td", user.uuid),
      createTableCell("td", user.userType),
      createTableCell("td", `${user.categoryName}${user.suffix ? ` ${user.suffix}` : ""}`),
      createTableCell("td", user.nickname),
      createTableCell("td", user.email),
      createTableCell("td", user.clientId),
      createTableCell("td", user.runAppName || user.detailAppName),
      createTableCell("td", user.os || user.regOs || user.userAgent),
      createTableCell("td", user.ipAddr)
    );
    tbody.append(row);
  }

  selectAllCheckbox.addEventListener("change", () => {
    for (const checkbox of rowCheckboxes) {
      checkbox.checked = selectAllCheckbox.checked;
    }

    selectAllCheckbox.indeterminate = false;
    updateDeleteUserButtonState();
  });

  thead.append(headerRow);
  table.append(thead, tbody);
  wrapper.append(table);

  return wrapper;
}

function renderDeleteUserCandidates(payload) {
  const summary = document.createElement("div");
  const users = Array.isArray(payload.users) ? payload.users : [];
  const retainedUsers = Array.isArray(payload.retainedUsers) ? payload.retainedUsers : [];
  const seedUser = payload.seedUser ?? null;

  deleteUserCandidateState = {
    clientId: payload.clientId,
    users
  };
  deleteUserCandidatesResult.className = "result-grid";
  summary.className = "result-summary";
  summary.append(
    Object.assign(document.createElement("span"), { textContent: `client_id ${payload.clientId}` }),
    Object.assign(document.createElement("span"), { textContent: `关联用户 ${payload.totalCount ?? users.length}` }),
    Object.assign(document.createElement("span"), { textContent: `可软注销 ${payload.selectableCount ?? users.length}` }),
    Object.assign(document.createElement("span"), { textContent: `保留 ${payload.retainedCount ?? retainedUsers.length}` })
  );

  const nodes = [summary];

  if (seedUser?.softDeleted && users.length === 0) {
    const message = document.createElement("div");

    message.className = "empty-state message-info";
    message.textContent = `用户 ${seedUser.uuid || seedUser.userId} 已软注销，无需重复删除。当前 client_id=${seedUser.clientId}`;
    nodes.push(message);
  }

  if (users.length > 0) {
    nodes.push(createSoftDeleteSelectionTable(users));
  } else if (!seedUser?.softDeleted) {
    const empty = document.createElement("div");

    empty.className = "empty-state query-result";
    empty.textContent = "当前设备没有可软注销用户";
    nodes.push(empty);
  }

  if (retainedUsers.length > 0) {
    const retainedTitle = document.createElement("div");
    const retainedTable = createHorizontalTable(
      ["user_id", "uuid", "类型", "分类", "原因"],
      retainedUsers.map((user) => [
        user.userId,
        user.uuid,
        user.userType,
        user.categoryName,
        user.reason || "-"
      ]),
      "soft-delete-retained-table"
    );

    retainedTitle.className = "result-section-title";
    retainedTitle.textContent = "保留用户";
    nodes.push(retainedTitle, retainedTable);
  }

  deleteUserCandidatesResult.replaceChildren(...nodes);
  updateDeleteUserButtonState();
}

function renderSoftDeleteUserResult(payload) {
  const summary = document.createElement("div");
  const users = Array.isArray(payload.users) ? payload.users : [];
  const userTable = createHorizontalTable(
    ["user_id", "uuid", "分类", "后缀"],
    users.map((user) => [
      user.userId,
      user.uuid,
      user.categoryName,
      user.suffix
    ]),
    "soft-delete-user-table"
  );
  const cacheRow = document.createElement("div");

  deleteUserResult.className = "result-grid";
  summary.className = "result-summary";
  summary.append(
    Object.assign(document.createElement("span"), { textContent: `删除状态 ${payload.status ?? "数据库软注销成功"}` }),
    Object.assign(document.createElement("span"), { textContent: `软注销 ${payload.totalCount ?? users.length}` }),
    Object.assign(document.createElement("span"), { textContent: `普通 ${payload.normalCount ?? 0}` }),
    Object.assign(document.createElement("span"), { textContent: `系统 ${payload.systemCount ?? 0}` }),
    Object.assign(document.createElement("span"), { textContent: `缓存 ${payload.cache?.status ?? "未执行"}` })
  );

  cacheRow.className = "result-row";
  cacheRow.append(
    createResultCell("缓存处理", payload.cache?.status ?? "未执行"),
    createResultCell("目标", payload.cache?.target ?? "delUserInfoHashData"),
    createResultCell("说明", payload.cache?.reason ?? "-")
  );

  deleteUserResult.replaceChildren(summary, userTable, cacheRow);
}

function renderDeleteStreamerResult(status, userId, uuid = "-", results = [], reason = "") {
  const row = document.createElement("div");
  const rows = Array.isArray(results) ? results : [];
  const table = rows.length > 0
    ? createHorizontalTable(
      ["目标", "匹配行", "变更行"],
      rows.map((item) => [
        item.target,
        item.affectedRows,
        item.changedRows
      ]),
      "delete-streamer-table"
    )
    : null;

  deleteStreamerResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("删除状态", status),
    createResultCell("user_id", userId || "未提交"),
    createResultCell("uuid", uuid || "-")
  );
  appendFailureReason(row, reason);

  deleteStreamerResult.replaceChildren(...(table ? [row, table] : [row]));
}

function renderDeleteStreamerInterviewVideoResult(status, userId, payload = {}, reason = "") {
  const row = document.createElement("div");

  deleteStreamerInterviewVideoResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("删除状态", status),
    createResultCell("user_id", userId || "未提交"),
    createResultCell("目标", payload.target ?? "vidate_test.user_resource"),
    createResultCell("type", payload.type ?? 600),
    createResultCell("匹配行", payload.affectedRows ?? "-"),
    createResultCell("变更行", payload.changedRows ?? "-")
  );
  appendFailureReason(row, reason);

  deleteStreamerInterviewVideoResult.replaceChildren(row);
}

function getSayhiRecordFields(records) {
  const preferredFields = ["_id", "from_uuid", "to_uuid", "updated_at", "created_at"];
  const fields = [];

  for (const field of preferredFields) {
    if (records.some((record) => Object.prototype.hasOwnProperty.call(record ?? {}, field))) {
      fields.push(field);
    }
  }

  for (const record of records) {
    for (const field of Object.keys(record ?? {})) {
      if (!fields.includes(field)) {
        fields.push(field);
      }
    }
  }

  return fields;
}

function createSayhiRecordsTable(records) {
  const fields = getSayhiRecordFields(records);
  const headers = ["序号", ...fields];
  const rows = records.map((record, index) => [
    index + 1,
    ...fields.map((field) => record?.[field])
  ]);

  return createHorizontalTable(headers, rows, "sayhi-record-table");
}

function appendFailureReason(row, reason) {
  if (!reason) {
    return;
  }

  row.append(createResultCell("失败原因", reason));
}

function renderWalletActionSuccess(container, payload) {
  const summary = document.createElement("div");

  container.className = "result-grid";
  summary.className = "result-summary";

  const uidText = document.createElement("span");
  const balanceText = document.createElement("span");
  uidText.textContent = `UID ${payload.userId}`;
  balanceText.textContent = `余额 ${payload.targetBalance}`;
  summary.append(uidText, balanceText);

  const rows = payload.results.map((row) => {
    const resultRow = document.createElement("div");
    const targetCell = document.createElement("div");
    const targetValue = document.createElement("div");
    const targetLabel = document.createElement("div");

    resultRow.className = "result-row";
    targetValue.className = "result-value";
    targetLabel.className = "result-label";
    targetValue.textContent = row.target;
    targetLabel.textContent = row.name;
    targetCell.append(targetValue, targetLabel);
    resultRow.append(
      targetCell,
      createResultCell("更新前", row.beforeBalance),
      createResultCell("更新后", row.afterBalance),
      createResultCell("匹配行", row.affectedRows),
      createResultCell("变更行", row.changedRows)
    );

    return resultRow;
  });

  container.replaceChildren(summary, ...rows);
}

function renderWalletBatchResult(items, balance) {
  const summary = document.createElement("div");
  const successCount = items.filter((item) => item.ok).length;
  const table = createHorizontalTable(
    ["UID", "更新状态", "目标余额", "写入结果", "失败原因"],
    items.map((item) => [
      item.userId,
      item.ok ? "成功" : "失败",
      balance,
      item.ok
        ? item.payload.results.map((row) => `${row.name}:${row.changedRows}`).join(" / ")
        : "-",
      item.error || "-"
    ]),
    "wallet-batch-table"
  );

  result.className = "result-grid";
  summary.className = "result-summary";
  summary.append(
    Object.assign(document.createElement("span"), { textContent: `总数 ${items.length}` }),
    Object.assign(document.createElement("span"), { textContent: `成功 ${successCount}` }),
    Object.assign(document.createElement("span"), { textContent: `失败 ${items.length - successCount}` }),
    Object.assign(document.createElement("span"), { textContent: `余额 ${balance}` })
  );

  result.replaceChildren(summary, table);
}

function renderSayhiCountSuccess(payload) {
  const summary = document.createElement("div");
  const uidText = document.createElement("span");
  const countText = document.createElement("span");
  const table = createHorizontalTable(
    ["操作项", "数据源", "更新前", "更新后", "匹配行", "变更行"],
    [[
      payload.result.target,
      payload.result.name,
      payload.result.beforeCount,
      payload.result.afterCount,
      payload.result.affectedRows,
      payload.result.changedRows
    ]],
    "sayhi-count-table"
  );

  sayhiCountResult.className = "result-grid";
  summary.className = "result-summary";

  uidText.textContent = `UID ${payload.userId}`;
  countText.textContent = `Count ${payload.targetCount}`;
  summary.append(uidText, countText);

  sayhiCountResult.replaceChildren(summary, table);
}

function renderMemberSubscriptionBatch(payload, fallbackUserIds, fallbackDuration, fallbackReason = "") {
  const results = Array.isArray(payload?.results) && payload.results.length > 0
    ? payload.results
    : fallbackUserIds.map((userId) => ({
      userId,
      duration: fallbackDuration,
      ok: false,
      error: fallbackReason || "执行失败"
    }));
  const summary = document.createElement("div");
  const table = createHorizontalTable(
    ["UID", "开通状态", "开通时长", "失败原因"],
    results.map((item) => [
      item.userId,
      item.ok ? "成功" : "失败",
      `${item.duration ?? payload?.duration ?? fallbackDuration} 秒`,
      item.error || "-"
    ]),
    "member-subscription-table"
  );
  const successCount = payload?.successCount ?? results.filter((item) => item.ok).length;
  const failureCount = payload?.failureCount ?? results.filter((item) => !item.ok).length;

  memberSubscriptionResult.className = "result-grid";
  summary.className = "result-summary";
  summary.append(
    Object.assign(document.createElement("span"), { textContent: `总数 ${results.length}` }),
    Object.assign(document.createElement("span"), { textContent: `成功 ${successCount}` }),
    Object.assign(document.createElement("span"), { textContent: `失败 ${failureCount}` })
  );

  memberSubscriptionResult.replaceChildren(summary, table);
}

function renderMemberSubscriptionSuccess(payload, userIds, duration) {
  renderMemberSubscriptionBatch(payload, userIds, duration);
}

function renderMemberSubscriptionError(userIds, duration, reason) {
  renderMemberSubscriptionBatch(null, userIds, duration || "未提交", reason);
}

async function updateWalletBalance(userId, balance) {
  const response = await fetch("/api/wallets/set-balance", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId,
      balance,
      confirm: true
    })
  });
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "执行失败");
  }

  return payload;
}

function getSuccessfulMemberUserIds(payload, fallbackUserIds) {
  const successIds = Array.isArray(payload?.results)
    ? payload.results.filter((item) => item.ok).map((item) => String(item.userId))
    : [];

  if (successIds.length > 0) {
    return successIds;
  }

  return payload?.ok ? fallbackUserIds : [];
}

async function promptAddCoinsAfterMemberSuccess(payload, fallbackUserIds) {
  const successUserIds = getSuccessfulMemberUserIds(payload, fallbackUserIds);

  if (successUserIds.length === 0) {
    return;
  }

  const shouldAddCoins = window.confirm("会员开通成功，是否增加金币？");

  if (!shouldAddCoins) {
    return;
  }

  const balance = String(window.prompt("请输入目标余额", balanceInput.value.trim()) ?? "").trim();

  if (balance === "") {
    return;
  }

  if (!/^\d{1,12}$/.test(balance)) {
    window.alert("目标余额只能填写 0 到 999999999999 之间的整数");
    return;
  }

  window.location.hash = "#walletOperation-addWalletCoins";
  activateRoute(window.location.hash);
  userIdInput.value = successUserIds[0];
  balanceInput.value = balance;
  result.className = "empty-state message-info";
  result.textContent = `正在给 ${successUserIds.length} 个用户增加金币`;
  submitButton.disabled = true;
  setButtonProgress(submitButton, 0, successUserIds.length);

  const items = [];

  for (const [index, userId] of successUserIds.entries()) {
    setButtonProgress(submitButton, index, successUserIds.length);

    try {
      const walletPayload = await updateWalletBalance(userId, balance);
      items.push({
        ok: true,
        userId,
        payload: walletPayload,
        error: ""
      });
    } catch (error) {
      items.push({
        ok: false,
        userId,
        payload: null,
        error: error.message || "执行失败"
      });
    }
  }

  setButtonProgress(submitButton, successUserIds.length, successUserIds.length);
  renderWalletBatchResult(items, balance);
  submitButton.disabled = !runtimeConfig.configured;
  resetButtonProgress(submitButton, "执行更新");
}

function canRunMemberSubscription() {
  return Boolean(runtimeConfig?.configured && runtimeConfig.memberEvent?.configured);
}

function canRunVideoInviteCard() {
  return Boolean(runtimeConfig?.configured && runtimeConfig.inviteCard?.configured);
}

function canRunFakeVideoInviteCard() {
  return Boolean(runtimeConfig?.fakeVideoInviteCard?.configured);
}

function canRunSendTextMessage() {
  return Boolean(runtimeConfig?.neteaseMessage?.configured);
}

function canRunBatchCreateConversation() {
  return Boolean(
    runtimeConfig?.configured &&
      runtimeConfig?.memberEvent?.configured &&
      runtimeConfig?.neteaseMessage?.configured
  );
}

function getBatchCreateConversationMissingKeys() {
  if (!runtimeConfig?.configured) {
    return runtimeConfig?.missingKeys ?? [];
  }

  return [
    ...(runtimeConfig.memberEvent?.missingKeys ?? []),
    ...(runtimeConfig.neteaseMessage?.missingKeys ?? [])
  ];
}

function canRunFakeVideoBehaviorDelete() {
  return Boolean(runtimeConfig?.sayhiQuery?.mongoConfigured);
}

function renderVideoInviteCardResult(status, userId, streamerId, reason = "") {
  const row = document.createElement("div");

  videoInviteCardResult.className = "result-grid";
  row.className = "result-row video-invite-result-row";
  row.append(
    createResultCell("下发状态", status),
    createResultCell("用户UID", userId || "未提交"),
    createResultCell("主播UID", streamerId || "未提交")
  );
  appendFailureReason(row, reason);

  videoInviteCardResult.replaceChildren(row);
}

function renderFakeVideoInviteCardResult(
  status,
  senderId,
  receiverId,
  httpStatus = "",
  curTime = "",
  businessCode = "",
  businessMessage = "",
  responseText = "",
  reason = ""
) {
  const row = document.createElement("div");

  fakeVideoInviteCardResult.className = "result-grid";
  row.className = "result-row video-invite-result-row";
  row.append(
    createResultCell("发送状态", status),
    createResultCell("发送方UUID", senderId || "未提交"),
    createResultCell("接收方UUID", receiverId || "未提交")
  );

  if (httpStatus) {
    row.append(createResultCell("接口状态", httpStatus));
  }

  if (curTime) {
    row.append(createResultCell("CurTime", curTime));
  }

  if (businessCode) {
    row.append(createResultCell("业务码", businessCode));
  }

  if (businessMessage) {
    row.append(createResultCell("接口返回", businessMessage));
  } else if (responseText) {
    row.append(createResultCell("接口返回", responseText));
  }

  appendFailureReason(row, reason);

  fakeVideoInviteCardResult.replaceChildren(row);
}

function renderFakeVideoBehaviorDeleteResult(status, userId, deletedCount, reason = "") {
  const row = document.createElement("div");

  fakeVideoBehaviorDeleteResult.className = "result-grid";
  row.className = "result-row video-invite-result-row";
  row.append(
    createResultCell("删除状态", status),
    createResultCell("user_id", userId || "未提交"),
    createResultCell("删除数量", deletedCount)
  );
  appendFailureReason(row, reason);

  fakeVideoBehaviorDeleteResult.replaceChildren(row);
}

function renderSendTextMessageResult(
  status,
  fromUuid,
  conversationType,
  toUuid,
  httpStatus = "",
  curTime = "",
  businessCode = "",
  businessMessage = "",
  responseText = "",
  reason = ""
) {
  const row = document.createElement("div");

  sendTextMessageResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("发送状态", status),
    createResultCell("发送方UUID", fromUuid || "未提交"),
    createResultCell("会话类型", conversationType || "1"),
    createResultCell("接收方UUID", toUuid || "未提交")
  );

  if (httpStatus) {
    row.append(createResultCell("接口状态", httpStatus));
  }

  if (curTime) {
    row.append(createResultCell("CurTime", curTime));
  }

  if (businessCode) {
    row.append(createResultCell("业务码", businessCode));
  }

  if (businessMessage) {
    row.append(createResultCell("接口返回", businessMessage));
  } else if (responseText) {
    row.append(createResultCell("接口返回", responseText));
  }

  appendFailureReason(row, reason);

  sendTextMessageResult.replaceChildren(row);
}

function renderBatchCreateConversationResult(payload, fallbackToUuid = "", fallbackReason = "") {
  const results = Array.isArray(payload?.results) ? payload.results : [];
  const summary = document.createElement("div");
  const rows = results.map((item, index) => [
    index + 1,
    item.userId || "-",
    item.fromUuid,
    item.toUserId || payload?.toUserId || "-",
    payload?.toUuid ?? fallbackToUuid,
    item.memberOk ? "成功" : "失败",
    item.connectionOk ? "成功" : "失败",
    item.connectionAction || "-",
    item.messageOk ? "成功" : "失败",
    item.memberDuration ? `${item.memberDuration} 秒` : "-",
    item.conversationId || "-",
    item.businessCode || "-",
    item.businessMessage || item.responseText || "-",
    item.failedStep ? `${item.failedStep}：${item.error || "-"}` : item.error || "-"
  ]);
  const fallbackRow =
    payload?.status === "running"
      ? [[1, "-", "-", payload?.toUserId || "-", payload?.toUuid ?? fallbackToUuid, "等待", "等待", "-", "等待", "-", "-", "-", "-", payload?.currentStep || "正在执行"]]
      : [[1, "-", "-", "-", fallbackToUuid || "未提交", "失败", "失败", "-", "失败", "-", "-", "-", "-", fallbackReason || payload?.error || "执行失败"]];
  const table = createHorizontalTable(
    ["序号", "发送方UID", "发送方UUID", "接收方UID", "接收方UUID", "会员状态", "业务会话状态", "建联动作", "云信接口状态", "会员时长", "会话ID", "业务码", "接口返回", "失败原因"],
    rows.length > 0 ? rows : fallbackRow,
    "batch-conversation-table"
  );
  const completedCount = payload?.completedCount ?? rows.length;
  const totalCount = payload?.totalCount ?? rows.length;

  batchCreateConversationResult.className = "result-grid";
  summary.className = "result-summary";
  summary.append(
    Object.assign(document.createElement("span"), { textContent: `进度 ${completedCount}/${totalCount}` }),
    Object.assign(document.createElement("span"), { textContent: `状态 ${payload?.status === "running" ? "执行中" : payload?.status === "failed" ? "失败" : "完成"}` }),
    Object.assign(document.createElement("span"), { textContent: `总数 ${payload?.totalCount ?? rows.length}` }),
    Object.assign(document.createElement("span"), { textContent: `会员成功 ${payload?.memberSuccessCount ?? 0}` }),
    Object.assign(document.createElement("span"), { textContent: `业务会话成功 ${payload?.connectionSuccessCount ?? 0}` }),
    Object.assign(document.createElement("span"), { textContent: `云信接口成功 ${payload?.messageSuccessCount ?? 0}` }),
    Object.assign(document.createElement("span"), { textContent: `全流程成功 ${payload?.successCount ?? 0}` }),
    Object.assign(document.createElement("span"), { textContent: `失败 ${payload?.failureCount ?? (rows.length > 0 ? 0 : 1)}` }),
    Object.assign(document.createElement("span"), { textContent: `并发 ${payload?.concurrency ?? "-"}` }),
    Object.assign(document.createElement("span"), { textContent: `同步等待 ${payload?.memberSyncDelayMs ?? 0}ms` })
  );

  if (payload?.currentStep) {
    summary.append(Object.assign(document.createElement("span"), { textContent: `当前 ${payload.currentStep}` }));
  }

  batchCreateConversationResult.replaceChildren(summary, table);
}

function setBatchCreateConversationProgressButton(payload) {
  setButtonProgress(
    batchCreateConversationButton,
    payload?.completedCount ?? 0,
    payload?.totalCount ?? 1
  );
}

async function pollBatchCreateConversation(jobId, toUuid) {
  while (true) {
    const response = await fetch(`/api/messages/batch-create-conversations/${encodeURIComponent(jobId)}`);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "查询执行进度失败");
    }

    renderBatchCreateConversationResult(payload, toUuid);
    setBatchCreateConversationProgressButton(payload);

    if (payload.status === "completed" || payload.status === "failed") {
      return payload;
    }

    await wait(1000);
  }
}

function renderFreeOneMinuteResult(status, userId, reason = "") {
  const row = document.createElement("div");

  freeOneMinuteResult.className = "result-grid";
  row.className = "result-row member-result-row";
  row.append(
    createResultCell("执行状态", status),
    createResultCell("userid", userId || "未提交")
  );
  appendFailureReason(row, reason);

  freeOneMinuteResult.replaceChildren(row);
}

function renderStreamerPpvAuditResult(status, userId, successCount, failureCount, reason = "") {
  const row = document.createElement("div");

  streamerPpvAuditResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("执行状态", status),
    createResultCell("主播UID", userId || "未提交"),
    createResultCell("成功数量", successCount),
    createResultCell("失败数量", failureCount)
  );
  appendFailureReason(row, reason);

  streamerPpvAuditResult.replaceChildren(row);
}

function renderStreamerFacelivenessCountResult(status, userId, payload = {}, reason = "") {
  const row = document.createElement("div");

  streamerFacelivenessCountResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("执行状态", status),
    createResultCell("主播UID", userId || "未提交"),
    createResultCell("更新前", payload.beforeCount ?? "-"),
    createResultCell("更新后", payload.afterCount ?? "-"),
    createResultCell("匹配行", payload.affectedRows ?? "-"),
    createResultCell("变更行", payload.changedRows ?? "-")
  );
  appendFailureReason(row, reason);

  streamerFacelivenessCountResult.replaceChildren(row);
}

function getStreamerAuditStatusLabel(auditStatus) {
  const labels = {
    0: "待审核",
    1: "已通过",
    2: "未通过"
  };

  return labels[String(auditStatus)] ?? "-";
}

function renderStreamerAuditStatusResult(status, userId, payload = {}, reason = "") {
  const row = document.createElement("div");
  const afterStatus = payload.afterAuditStatus ?? payload.targetAuditStatus;

  streamerAuditStatusResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("执行状态", status),
    createResultCell("主播UID", userId || "未提交"),
    createResultCell("更新前", payload.beforeAuditStatus ?? "-"),
    createResultCell("更新后", afterStatus ?? "-"),
    createResultCell("状态说明", getStreamerAuditStatusLabel(afterStatus)),
    createResultCell("匹配行", payload.affectedRows ?? "-"),
    createResultCell("变更行", payload.changedRows ?? "-")
  );
  appendFailureReason(row, reason);

  streamerAuditStatusResult.replaceChildren(row);
}

function renderSayhiQueryError(message) {
  sayhiQueryResult.className = "empty-state query-result message-error";
  sayhiQueryResult.textContent = message;
}

function renderSayhiQueryMessage(message, className = "message-info") {
  sayhiQueryResult.className = `empty-state query-result ${className}`;
  sayhiQueryResult.textContent = message;
}

function renderSayhiQuerySuccess(payload) {
  const summary = document.createElement("div");
  const uidText = document.createElement("span");
  const uuidText = document.createElement("span");
  const countText = document.createElement("span");
  const records = Array.isArray(payload.records) ? payload.records : [];
  const recordList = document.createElement("div");

  sayhiQueryResult.className = "query-result result-grid";
  summary.className = "result-summary";
  recordList.className = "record-list";
  uidText.textContent = `UID ${payload.userId}`;
  uuidText.textContent = `UUID ${payload.uuid}`;
  countText.textContent = `${payload.count} 条`;

  summary.append(uidText, uuidText, countText);

  if (records.length === 0) {
    const empty = document.createElement("div");

    empty.className = "empty-state";
    empty.textContent = "暂无数据";
    recordList.append(empty);
  } else {
    recordList.append(createSayhiRecordsTable(records));
  }

  sayhiQueryResult.replaceChildren(summary, recordList);
}

function renderDeleteSayhiResult(status, userId, uuid, deletedCount, results = [], reason = "") {
  const summary = document.createElement("div");
  const resultRows = Array.isArray(results) ? results : [];
  const table = createHorizontalTable(
    ["类型", "目标", "操作项", "删除数量"],
    resultRows.map((row) => [
      row.type,
      row.source,
      row.name,
      row.deletedCount
    ]),
    "sayhi-delete-table"
  );

  deleteSayhiResult.className = "result-grid";
  summary.className = "result-summary";
  summary.append(
    Object.assign(document.createElement("span"), { textContent: `删除状态 ${status}` }),
    Object.assign(document.createElement("span"), { textContent: `user_id ${userId || "未提交"}` }),
    Object.assign(document.createElement("span"), { textContent: `uuid ${uuid || "未识别"}` }),
    Object.assign(document.createElement("span"), { textContent: `总删除 ${deletedCount}` })
  );

  if (reason) {
    summary.append(Object.assign(document.createElement("span"), { textContent: `失败原因 ${reason}` }));
  }

  deleteSayhiResult.replaceChildren(summary, table);
}

function appendInfoItem(container, label, value) {
  const item = document.createElement("div");
  const labelElement = document.createElement("div");
  const valueElement = document.createElement("div");

  item.className = "target-item";
  labelElement.className = "result-label";
  valueElement.className = "result-value";
  labelElement.textContent = label;
  valueElement.textContent = value ?? "未识别";
  item.append(labelElement, valueElement);
  container.append(item);
}

function renderIosPackageSuccess(payload) {
  const summary = document.createElement("div");
  const appNameText = document.createElement("span");
  const statusText = document.createElement("span");
  const details = document.createElement("div");
  const listedText = payload.isListed === true ? "是" : payload.isListed === false ? "否" : "未识别";

  iosPackageResult.className = "query-result result-grid";
  summary.className = "result-summary";
  details.className = "target-list";
  appNameText.textContent = `app_name ${payload.appName}`;
  statusText.textContent = payload.statusText;
  summary.append(appNameText, statusText);

  appendInfoItem(details, "是否在架", listedText);
  appendInfoItem(details, "查询状态", `HTTP ${payload.httpStatus}`);
  appendInfoItem(details, "查询时间", new Date(payload.checkedAt).toLocaleString());

  iosPackageResult.replaceChildren(summary, details);
}

function renderAuditStatusSuccess(payload) {
  const summary = document.createElement("div");
  const appNameText = document.createElement("span");
  const modeText = document.createElement("span");
  const row = document.createElement("div");
  const targetCell = document.createElement("div");
  const targetValue = document.createElement("div");
  const targetLabel = document.createElement("div");

  auditStatusResult.className = "result-grid";
  summary.className = "result-summary";
  row.className = "result-row";
  targetValue.className = "result-value";
  targetLabel.className = "result-label";
  appNameText.textContent = `appname ${payload.appName}`;
  modeText.textContent = payload.modeName;
  summary.append(appNameText, modeText);

  targetValue.textContent = "防审核状态";
  targetLabel.textContent = "操作项";
  targetCell.append(targetValue, targetLabel);
  row.append(
    targetCell,
    createResultCell("更新前", payload.result.beforeAuditedAt),
    createResultCell("更新后", payload.result.afterAuditedAt),
    createResultCell("匹配行", payload.result.affectedRows),
    createResultCell("变更行", payload.result.changedRows)
  );

  auditStatusResult.replaceChildren(summary, row);
}

function renderTestDataQuerySuccess(payload) {
  const result = payload.result ?? {};
  const summary = document.createElement("div");
  const totalText = document.createElement("span");
  const displayText = document.createElement("span");
  const columns = Array.isArray(result.columns) ? result.columns : [];
  const rows = Array.isArray(result.rows) ? result.rows : [];

  testDataQueryResult.className = "query-result result-grid";
  summary.className = "result-summary";
  totalText.textContent = `总数 ${result.totalRows ?? rows.length}`;
  displayText.textContent = result.truncated
    ? `展示 ${result.displayedRows ?? rows.length} / 最多 ${result.maxRows ?? rows.length}`
    : `展示 ${result.displayedRows ?? rows.length}`;
  summary.append(totalText, displayText);

  if (columns.length === 0) {
    const empty = document.createElement("div");

    empty.className = "empty-state query-result";
    empty.textContent = "查询成功，无数据";
    testDataQueryResult.replaceChildren(summary, empty);
    return;
  }

  const tableRows = rows.map((row) => columns.map((column) => row?.[column]));
  const table = createHorizontalTable(columns, tableRows, "test-data-query-table");

  if (rows.length === 0) {
    const empty = document.createElement("div");

    empty.className = "empty-state query-result";
    empty.textContent = "查询成功，无数据";
    testDataQueryResult.replaceChildren(summary, table, empty);
    return;
  }

  testDataQueryResult.replaceChildren(summary, table);
}

function renderAnchorPasswordResult(status, userId, number = "未找到", password = "未返回", reason = "") {
  const row = document.createElement("div");

  anchorPasswordResult.className = "result-grid";
  row.className = "result-row streamer-pp-result-row";
  row.append(
    createResultCell("设置状态", status),
    createResultCell("主播UID", userId || "未提交"),
    createResultCell("number", number),
    createResultCell("密码", password)
  );
  appendFailureReason(row, reason);

  anchorPasswordResult.replaceChildren(row);
}

function renderSuccess(payload) {
  renderWalletActionSuccess(result, payload);
}

async function loadRuntimeConfig() {
  const response = await fetch("/api/config");
  runtimeConfig = await response.json();

  balanceInput.value = "";

  const canDeleteSayhi = runtimeConfig.configured && runtimeConfig.sayhiQuery?.mongoConfigured;

  if (!runtimeConfig.sayhiQuery?.mongoConfigured) {
    querySayhiButton.disabled = true;
    fakeVideoBehaviorDeleteButton.disabled = true;
    renderSayhiQueryMessage(`缺少 ${runtimeConfig.sayhiQuery?.missingMongoKeys.join(", ")}，无法执行查询`, "message-warn");
    renderActionMessage(fakeVideoBehaviorDeleteResult, `缺少 ${runtimeConfig.sayhiQuery?.missingMongoKeys.join(", ")}，无法删除假视频下发`, "message-warn");
  } else {
    querySayhiButton.disabled = false;
    fakeVideoBehaviorDeleteButton.disabled = false;
  }

  deleteSayhiButton.disabled = !canDeleteSayhi;

  if (!canDeleteSayhi) {
    const missingKeys = [
      ...(runtimeConfig.missingKeys ?? []),
      ...(runtimeConfig.sayhiQuery?.missingMongoKeys ?? [])
    ];

    renderActionMessage(deleteSayhiResult, `缺少 ${missingKeys.join(", ")}，无法删除sayhi数据`, "message-warn");
  }

  if (runtimeConfig.configured) {
    setStatus(`${runtimeConfig.dbHost}:${runtimeConfig.dbPort}`, "ready");
    submitButton.disabled = false;
    clearWalletButton.disabled = false;
    sayhiCountButton.disabled = false;
    auditStatusButton.disabled = false;
    freeOneMinuteButton.disabled = false;
    streamerPpvAuditButton.disabled = false;
    streamerFacelivenessCountButton.disabled = false;
    streamerAuditStatusButton.disabled = false;
    anchorPasswordButton.disabled = false;
    testDataQueryButton.disabled = false;
    deleteUserQueryButton.disabled = false;
    deleteStreamerButton.disabled = false;
    deleteStreamerInterviewVideoButton.disabled = false;
    updateDeleteUserButtonState();
    memberSubscriptionButton.disabled = !runtimeConfig.memberEvent?.configured;
    videoInviteCardButton.disabled = !runtimeConfig.inviteCard?.configured;
    fakeVideoInviteCardButton.disabled = !runtimeConfig.fakeVideoInviteCard?.configured;
    fakeVideoBehaviorDeleteButton.disabled = !canRunFakeVideoBehaviorDelete();
    sendTextMessageButton.disabled = !canRunSendTextMessage();
    batchCreateConversationButton.disabled = !canRunBatchCreateConversation();

    if (!runtimeConfig.memberEvent?.configured) {
      renderActionMessage(
        memberSubscriptionResult,
        `缺少 ${runtimeConfig.memberEvent?.missingKeys.join(", ")}，无法开通会员`,
        "message-warn"
      );
    }

    if (!runtimeConfig.inviteCard?.configured) {
      renderActionMessage(
        videoInviteCardResult,
        `缺少 ${runtimeConfig.inviteCard?.missingKeys.join(", ")}，无法下发邀请卡`,
        "message-warn"
      );
    }

    if (!runtimeConfig.fakeVideoInviteCard?.configured) {
      renderActionMessage(
        fakeVideoInviteCardResult,
        `缺少 ${runtimeConfig.fakeVideoInviteCard?.missingKeys.join(", ")}，无法发送假视频邀请卡`,
        "message-warn"
      );
    }

    if (!runtimeConfig.neteaseMessage?.configured) {
      renderActionMessage(
        sendTextMessageResult,
        `缺少 ${runtimeConfig.neteaseMessage?.missingKeys.join(", ")}，无法发送文本消息`,
        "message-warn"
      );
    }

    if (!canRunBatchCreateConversation()) {
      renderActionMessage(
        batchCreateConversationResult,
        `缺少 ${getBatchCreateConversationMissingKeys().join(", ")}，无法批量创建会话`,
        "message-warn"
      );
    }

    return;
  }

  setStatus(`缺少 ${runtimeConfig.missingKeys.join(", ")}`, "blocked");
  submitButton.disabled = true;
  clearWalletButton.disabled = true;
  sayhiCountButton.disabled = true;
  auditStatusButton.disabled = true;
  freeOneMinuteButton.disabled = true;
  streamerPpvAuditButton.disabled = true;
  streamerFacelivenessCountButton.disabled = true;
  streamerAuditStatusButton.disabled = true;
  anchorPasswordButton.disabled = true;
  testDataQueryButton.disabled = true;
  deleteUserQueryButton.disabled = true;
  deleteUserDeleteButton.disabled = true;
  deleteStreamerButton.disabled = true;
  deleteStreamerInterviewVideoButton.disabled = true;
  memberSubscriptionButton.disabled = true;
  videoInviteCardButton.disabled = true;
  fakeVideoInviteCardButton.disabled = !runtimeConfig.fakeVideoInviteCard?.configured;
  fakeVideoBehaviorDeleteButton.disabled = !canRunFakeVideoBehaviorDelete();
  sendTextMessageButton.disabled = !canRunSendTextMessage();
  batchCreateConversationButton.disabled = true;
  renderActionMessage(memberSubscriptionResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法开通会员`, "message-warn");
  renderActionMessage(deleteUserCandidatesResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法查询关联用户`, "message-warn");
  renderActionMessage(deleteUserResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法软注销用户`, "message-warn");
  renderActionMessage(deleteStreamerResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法删除主播`, "message-warn");
  renderActionMessage(deleteStreamerInterviewVideoResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法删除主播面试视频`, "message-warn");
  renderActionMessage(sayhiCountResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新sayhi次数`, "message-warn");
  renderActionMessage(videoInviteCardResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法下发邀请卡`, "message-warn");
  if (!runtimeConfig.fakeVideoInviteCard?.configured) {
    renderActionMessage(
      fakeVideoInviteCardResult,
      `缺少 ${runtimeConfig.fakeVideoInviteCard?.missingKeys.join(", ")}，无法发送假视频邀请卡`,
      "message-warn"
    );
  }
  if (!runtimeConfig.neteaseMessage?.configured) {
    renderActionMessage(
      sendTextMessageResult,
      `缺少 ${runtimeConfig.neteaseMessage?.missingKeys.join(", ")}，无法发送文本消息`,
      "message-warn"
    );
  }
  renderActionMessage(batchCreateConversationResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法批量创建会话`, "message-warn");
  renderActionMessage(freeOneMinuteResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法刷新免费一分钟`, "message-warn");
  renderActionMessage(streamerPpvAuditResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法执行主播pp审核`, "message-warn");
  renderActionMessage(streamerFacelivenessCountResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新人脸审核次数`, "message-warn");
  renderActionMessage(streamerAuditStatusResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新主播状态`, "message-warn");
  renderActionMessage(anchorPasswordResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法设置主播账户密码`, "message-warn");
  renderActionMessage(auditStatusResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新防审核状态`, "message-warn");
  renderActionMessage(testDataQueryResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法查询测试数据`, "message-warn");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = userIdInput.value.trim();
  const balance = balanceInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderError("用户id只能包含数字");
    userIdInput.focus();
    return;
  }

  if (!/^\d{1,12}$/.test(balance)) {
    renderError("目标余额只能填写 0 到 999999999999 之间的整数");
    balanceInput.focus();
    return;
  }

  const confirmed = window.confirm(`确认将 UID ${userId} 的金币余额设置为 ${balance}？`);

  if (!confirmed) {
    return;
  }

  submitButton.disabled = true;
  setButtonProgress(submitButton);
  result.className = "empty-state message-info";
  result.textContent = "正在执行";

  try {
    const payload = await updateWalletBalance(userId, balance);

    renderSuccess(payload);
  } catch (error) {
    renderError(error.message);
  } finally {
    submitButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(submitButton, "执行更新");
  }
});

walletClearForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = clearWalletUserIdInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderError("用户id只能包含数字");
    clearWalletUserIdInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderError(`缺少 ${runtimeConfig.missingKeys.join(", ")}，无法执行清空`);
    return;
  }

  const confirmed = window.confirm(`确认将 UID ${userId} 的金币余额清空为 0？`);

  if (!confirmed) {
    return;
  }

  clearWalletButton.disabled = true;
  setButtonProgress(clearWalletButton);
  result.className = "empty-state message-info";
  result.textContent = "正在执行";

  try {
    const response = await fetch("/api/wallets/clear-balance", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderWalletActionSuccess(result, payload);
  } catch (error) {
    renderError(error.message);
  } finally {
    clearWalletButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(clearWalletButton, "清空金币");
  }
});

sayhiQueryForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = sayhiQueryUserIdInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderSayhiQueryError("用户id只能包含数字");
    sayhiQueryUserIdInput.focus();
    return;
  }

  if (!runtimeConfig.sayhiQuery?.mongoConfigured) {
    renderSayhiQueryError(`缺少 ${runtimeConfig.sayhiQuery?.missingMongoKeys.join(", ")}，无法执行查询`);
    return;
  }

  querySayhiButton.disabled = true;
  setButtonProgress(querySayhiButton, 0, 1, "查询中");
  renderSayhiQueryMessage("正在查询");

  try {
    const response = await fetch(`/api/sayhi-records?userId=${encodeURIComponent(userId)}`);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "查询失败");
    }

    renderSayhiQuerySuccess(payload);
  } catch (error) {
    renderSayhiQueryError(error.message);
  } finally {
    querySayhiButton.disabled = !runtimeConfig.sayhiQuery?.mongoConfigured;
    resetButtonProgress(querySayhiButton, "查询数据");
  }
});

deleteSayhiForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = deleteSayhiUserIdInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(deleteSayhiResult, "用户id只能包含数字");
    deleteSayhiUserIdInput.focus();
    return;
  }

  if (!runtimeConfig.configured || !runtimeConfig.sayhiQuery?.mongoConfigured) {
    const missingKeys = [
      ...(runtimeConfig.missingKeys ?? []),
      ...(runtimeConfig.sayhiQuery?.missingMongoKeys ?? [])
    ];

    renderActionError(deleteSayhiResult, `缺少 ${missingKeys.join(", ")}，无法删除sayhi数据`);
    return;
  }

  const confirmed = window.confirm(`确认删除 user_id ${userId} 的 sayhi 数据？`);

  if (!confirmed) {
    return;
  }

  deleteSayhiButton.disabled = true;
  setButtonProgress(deleteSayhiButton);
  renderActionMessage(deleteSayhiResult, "正在执行");

  try {
    const response = await fetch("/api/sayhi-records/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderDeleteSayhiResult("成功", payload.userId, payload.uuid, payload.totalDeleted, payload.results);
  } catch (error) {
    renderDeleteSayhiResult("失败", userId, "", 0, [], error.message);
  } finally {
    deleteSayhiButton.disabled = !runtimeConfig.configured || !runtimeConfig.sayhiQuery?.mongoConfigured;
    resetButtonProgress(deleteSayhiButton, "删除sayhi数据");
  }
});

memberSubscriptionForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const uidText = memberUserIdInput.value.trim();
  const duration = memberDurationInput.value.trim();
  let userIds = [];

  try {
    userIds = parseUserIds(uidText);
  } catch (error) {
    renderActionError(memberSubscriptionResult, error.message);
    memberUserIdInput.focus();
    return;
  }

  if (!/^\d{1,12}$/.test(duration) || Number(duration) <= 0) {
    renderActionError(memberSubscriptionResult, "时长只能填写 1 到 999999999999 秒之间的整数");
    memberDurationInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(memberSubscriptionResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法开通会员`);
    return;
  }

  if (!runtimeConfig.memberEvent?.configured) {
    renderActionError(memberSubscriptionResult, `缺少 ${runtimeConfig.memberEvent?.missingKeys.join(", ")}，无法开通会员`);
    return;
  }

  const confirmed = window.confirm(`确认给 ${userIds.length} 个 UID 开通 ${duration} 秒会员？\n${userIds.join(", ")}`);

  if (!confirmed) {
    return;
  }

  memberSubscriptionButton.disabled = true;
  setButtonProgress(memberSubscriptionButton);
  renderActionMessage(memberSubscriptionResult, "正在执行");

  try {
    const response = await fetch("/api/member-subscription/activate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        uid: userIds.join(","),
        duration,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderMemberSubscriptionSuccess(payload, userIds, duration);
    await promptAddCoinsAfterMemberSuccess(payload, userIds);
  } catch (error) {
    renderMemberSubscriptionError(userIds, duration, error.message);
  } finally {
    memberSubscriptionButton.disabled = !canRunMemberSubscription();
    resetButtonProgress(memberSubscriptionButton, "开通会员");
  }
});

deleteUserQueryForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  let lookup = "";

  try {
    lookup = validateSoftDeleteLookup(deleteUserLookupInput.value);
  } catch (error) {
    renderActionError(deleteUserCandidatesResult, error.message);
    deleteUserLookupInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(deleteUserCandidatesResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法查询关联用户`);
    return;
  }

  deleteUserCandidateState = {
    clientId: "",
    users: []
  };
  deleteUserDeleteButton.disabled = true;
  deleteUserQueryButton.disabled = true;
  setButtonProgress(deleteUserQueryButton);
  renderActionMessage(deleteUserCandidatesResult, "正在查询关联用户");

  try {
    const response = await fetch(`/api/users/soft-delete/candidates?lookup=${encodeURIComponent(lookup)}`);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "查询失败");
    }

    renderDeleteUserCandidates(payload);
  } catch (error) {
    renderActionError(deleteUserCandidatesResult, error.message);
  } finally {
    deleteUserQueryButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(deleteUserQueryButton, "查询关联用户");
  }
});

deleteUserDeleteForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userIds = getSelectedDeleteUserIds();

  if (userIds.length === 0) {
    renderActionError(deleteUserResult, "请先勾选需要软注销的用户");
    return;
  }

  if (!deleteUserCandidateState.clientId) {
    renderActionError(deleteUserResult, "请先查询关联用户");
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(deleteUserResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法软注销用户`);
    return;
  }

  const confirmed = window.confirm(`确认软注销 client_id=${deleteUserCandidateState.clientId} 下选中的 ${userIds.length} 个用户？\n此操作会追加后缀并使账号凭据失效，不删除数据行。`);

  if (!confirmed) {
    return;
  }

  deleteUserDeleteButton.disabled = true;
  setButtonProgress(deleteUserDeleteButton);
  renderActionMessage(deleteUserResult, "正在软注销用户");

  try {
    const response = await fetch("/api/users/soft-delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        clientId: deleteUserCandidateState.clientId,
        userIds,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "软注销失败");
    }

    renderSoftDeleteUserResult(payload);
    deleteUserCandidateState = {
      clientId: "",
      users: []
    };
  } catch (error) {
    renderActionError(deleteUserResult, error.message);
  } finally {
    resetButtonProgress(deleteUserDeleteButton, "软注销选中用户");
    updateDeleteUserButtonState();
  }
});

deleteStreamerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userIdentifier = deleteStreamerIdentifierInput.value.trim();

  if (!/^\d{1,64}$/.test(userIdentifier)) {
    renderActionError(deleteStreamerResult, "主播标识只能填写用户id或uuid");
    deleteStreamerIdentifierInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(deleteStreamerResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法删除主播`);
    return;
  }

  const confirmed = window.confirm(`确认删除主播 ${userIdentifier}？\n此操作会将 user_auth、user、user_detail 的 deleted_at 设置为 1。`);

  if (!confirmed) {
    return;
  }

  deleteStreamerButton.disabled = true;
  setButtonProgress(deleteStreamerButton);
  renderActionMessage(deleteStreamerResult, "正在删除主播");

  try {
    const response = await fetch("/api/streamer/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: userIdentifier,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "删除主播失败");
    }

    renderDeleteStreamerResult(payload.result.status, payload.userId, payload.uuid, payload.result.results);
  } catch (error) {
    renderDeleteStreamerResult("失败", userIdentifier, "-", [], error.message);
  } finally {
    deleteStreamerButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(deleteStreamerButton, "删除主播");
  }
});

deleteStreamerInterviewVideoForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userIdentifier = deleteStreamerInterviewVideoIdentifierInput.value.trim();

  if (!/^\d{1,64}$/.test(userIdentifier)) {
    renderActionError(deleteStreamerInterviewVideoResult, "主播标识只能填写用户id或uuid");
    deleteStreamerInterviewVideoIdentifierInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(deleteStreamerInterviewVideoResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法删除主播面试视频`);
    return;
  }

  const confirmed = window.confirm(`确认删除主播 ${userIdentifier} 的面试视频？\n此操作会将 user_resource 中 type=600 的 deleted_at 设置为当前时间戳。`);

  if (!confirmed) {
    return;
  }

  deleteStreamerInterviewVideoButton.disabled = true;
  setButtonProgress(deleteStreamerInterviewVideoButton);
  renderActionMessage(deleteStreamerInterviewVideoResult, "正在删除主播面试视频");

  try {
    const response = await fetch("/api/streamer/interview-video/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: userIdentifier,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "删除主播面试视频失败");
    }

    renderDeleteStreamerInterviewVideoResult(payload.result.status, payload.userId, payload.result);
  } catch (error) {
    renderDeleteStreamerInterviewVideoResult("失败", userIdentifier, {}, error.message);
  } finally {
    deleteStreamerInterviewVideoButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(deleteStreamerInterviewVideoButton, "删除面试视频");
  }
});

sayhiCountForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = sayhiCountUserIdInput.value.trim();
  const count = sayhiCountInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(sayhiCountResult, "用户id只能包含数字");
    sayhiCountUserIdInput.focus();
    return;
  }

  if (!/^\d{1,12}$/.test(count) || Number(count) <= 0) {
    renderActionError(sayhiCountResult, "sayhi次数只能填写 1 到 999999999999 之间的整数");
    sayhiCountInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(sayhiCountResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新sayhi次数`);
    return;
  }

  const confirmed = window.confirm(`确认将 UID ${userId} 的 sayhi count 设置为 ${count}？`);

  if (!confirmed) {
    return;
  }

  sayhiCountButton.disabled = true;
  setButtonProgress(sayhiCountButton);
  renderActionMessage(sayhiCountResult, "正在执行");

  try {
    const response = await fetch("/api/sayhi-count/set", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        count,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderSayhiCountSuccess(payload);
  } catch (error) {
    renderActionError(sayhiCountResult, error.message);
  } finally {
    sayhiCountButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(sayhiCountButton, "更新sayhi次数");
  }
});

videoInviteCardForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = inviteCardUserIdInput.value.trim();
  const streamerId = inviteCardStreamerIdInput.value.trim();
  const streamerToken = inviteCardStreamerTokenInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(videoInviteCardResult, "用户id只能包含数字");
    inviteCardUserIdInput.focus();
    return;
  }

  if (!/^\d{1,32}$/.test(streamerId)) {
    renderActionError(videoInviteCardResult, "用户id只能包含数字");
    inviteCardStreamerIdInput.focus();
    return;
  }

  if (streamerToken === "") {
    renderActionError(videoInviteCardResult, "主播 token 不能为空");
    inviteCardStreamerTokenInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(videoInviteCardResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法下发邀请卡`);
    return;
  }

  if (!runtimeConfig.inviteCard?.configured) {
    renderActionError(videoInviteCardResult, `缺少 ${runtimeConfig.inviteCard?.missingKeys.join(", ")}，无法下发邀请卡`);
    return;
  }

  const confirmed = window.confirm(`确认给用户 UID ${userId} 下发主播 UID ${streamerId} 的视频邀请卡？`);

  if (!confirmed) {
    return;
  }

  videoInviteCardButton.disabled = true;
  setButtonProgress(videoInviteCardButton);
  renderActionMessage(videoInviteCardResult, "正在执行");

  try {
    const response = await fetch("/api/video-invite-card/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        streamerId,
        streamerToken,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderVideoInviteCardResult("成功", payload.userId, payload.streamerId);
  } catch (error) {
    renderVideoInviteCardResult("失败", userId, streamerId, error.message);
  } finally {
    videoInviteCardButton.disabled = !canRunVideoInviteCard();
    resetButtonProgress(videoInviteCardButton, "下发邀请卡");
  }
});

fakeVideoInviteCardForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const senderId = fakeVideoUserUuidInput.value.trim();
  const receiverId = fakeVideoStreamerUuidInput.value.trim();

  if (!isValidUuid(senderId)) {
    renderActionError(fakeVideoInviteCardResult, "发送方uuid只能包含字母、数字、下划线或中划线，长度不能超过 128");
    fakeVideoUserUuidInput.focus();
    return;
  }

  if (!isValidUuid(receiverId)) {
    renderActionError(fakeVideoInviteCardResult, "接收方uuid只能包含字母、数字、下划线或中划线，长度不能超过 128");
    fakeVideoStreamerUuidInput.focus();
    return;
  }

  if (!runtimeConfig.fakeVideoInviteCard?.configured) {
    renderActionError(
      fakeVideoInviteCardResult,
      `缺少 ${runtimeConfig.fakeVideoInviteCard?.missingKeys.join(", ")}，无法发送假视频邀请卡`
    );
    return;
  }

  const confirmed = window.confirm(`确认发送假视频邀请卡？\n发送方uuid: ${senderId}\n接收方uuid: ${receiverId}`);

  if (!confirmed) {
    return;
  }

  fakeVideoInviteCardButton.disabled = true;
  setButtonProgress(fakeVideoInviteCardButton);
  renderActionMessage(fakeVideoInviteCardResult, "正在执行");

  try {
    const response = await fetch("/api/fake-video-invite-card/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        senderId,
        receiverId,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderFakeVideoInviteCardResult(
      "成功",
      payload.senderId,
      payload.receiverId,
      `HTTP ${payload.delivery?.httpStatus ?? "-"}`,
      payload.delivery?.curTime ?? "",
      payload.delivery?.businessCode ?? "",
      payload.delivery?.businessMessage ?? "",
      payload.delivery?.responseText ?? ""
    );
  } catch (error) {
    renderFakeVideoInviteCardResult("失败", senderId, receiverId, "", "", "", "", "", error.message);
  } finally {
    fakeVideoInviteCardButton.disabled = !canRunFakeVideoInviteCard();
    resetButtonProgress(fakeVideoInviteCardButton, "发送假视频邀请卡（仅下发通知，视频无法进入）");
  }
});

fakeVideoBehaviorDeleteForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = fakeVideoBehaviorUserIdInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(fakeVideoBehaviorDeleteResult, "用户id只能包含数字");
    fakeVideoBehaviorUserIdInput.focus();
    return;
  }

  if (!canRunFakeVideoBehaviorDelete()) {
    renderActionError(
      fakeVideoBehaviorDeleteResult,
      `缺少 ${runtimeConfig.sayhiQuery?.missingMongoKeys.join(", ")}，无法删除假视频下发`
    );
    return;
  }

  const confirmed = window.confirm(`确认删除 user_id ${userId} 的假视频下发数据？`);

  if (!confirmed) {
    return;
  }

  fakeVideoBehaviorDeleteButton.disabled = true;
  setButtonProgress(fakeVideoBehaviorDeleteButton);
  renderActionMessage(fakeVideoBehaviorDeleteResult, "正在执行");

  try {
    const response = await fetch("/api/fake-video-invite-card/delete-behavior", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderFakeVideoBehaviorDeleteResult("成功", payload.userId, payload.totalDeleted);
  } catch (error) {
    renderFakeVideoBehaviorDeleteResult("失败", userId, 0, error.message);
  } finally {
    fakeVideoBehaviorDeleteButton.disabled = !canRunFakeVideoBehaviorDelete();
    resetButtonProgress(fakeVideoBehaviorDeleteButton, "删除假视频下发");
  }
});

sendTextMessageForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fromUuid = sendMessageFromUuidInput.value.trim();
  const toUuid = sendMessageToUuidInput.value.trim();
  const conversationType = sendMessageConversationTypeInput.value.trim() || "1";
  const text = sendMessageTextInput.value.trim();

  if (!isValidUuid(fromUuid)) {
    renderActionError(sendTextMessageResult, "发送方 UUID 只能包含字母、数字、下划线或中划线，长度不能超过 128");
    sendMessageFromUuidInput.focus();
    return;
  }

  if (!isValidUuid(toUuid)) {
    renderActionError(sendTextMessageResult, "接收方 UUID 只能包含字母、数字、下划线或中划线，长度不能超过 128");
    sendMessageToUuidInput.focus();
    return;
  }

  if (!/^\d{1,4}$/.test(conversationType)) {
    renderActionError(sendTextMessageResult, "会话类型只能包含数字");
    sendMessageConversationTypeInput.focus();
    return;
  }

  if (text === "") {
    renderActionError(sendTextMessageResult, "请输入文本消息内容");
    sendMessageTextInput.focus();
    return;
  }

  if (text.length > 1000) {
    renderActionError(sendTextMessageResult, "文本消息内容不能超过 1000 个字符");
    sendMessageTextInput.focus();
    return;
  }

  if (!canRunSendTextMessage()) {
    renderActionError(
      sendTextMessageResult,
      `缺少 ${runtimeConfig.neteaseMessage?.missingKeys.join(", ")}，无法发送文本消息`
    );
    return;
  }

  const confirmed = window.confirm(`确认发送文本消息？\n会话: ${fromUuid}|${conversationType}|${toUuid}`);

  if (!confirmed) {
    return;
  }

  sendTextMessageButton.disabled = true;
  setButtonProgress(sendTextMessageButton);
  renderActionMessage(sendTextMessageResult, "正在执行");

  try {
    const response = await fetch("/api/messages/send-text", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fromUuid,
        conversationType,
        toUuid,
        text,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderSendTextMessageResult(
      "成功",
      payload.fromUuid,
      payload.conversationType,
      payload.toUuid,
      `HTTP ${payload.delivery?.httpStatus ?? "-"}`,
      payload.delivery?.curTime ?? "",
      payload.delivery?.businessCode ?? "",
      payload.delivery?.businessMessage ?? "",
      payload.delivery?.responseText ?? ""
    );
  } catch (error) {
    renderSendTextMessageResult("失败", fromUuid, conversationType, toUuid, "", "", "", "", "", error.message);
  } finally {
    sendTextMessageButton.disabled = !canRunSendTextMessage();
    resetButtonProgress(sendTextMessageButton, "发送文本消息");
  }
});

batchCreateConversationForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const toUuid = batchConversationToUuidInput.value.trim();
  const count = batchConversationCountInput.value.trim();

  if (!isValidUuid(toUuid)) {
    renderActionError(batchCreateConversationResult, "接收方 UUID 只能包含字母、数字、下划线或中划线，长度不能超过 128");
    batchConversationToUuidInput.focus();
    return;
  }

  if (count !== "" && (!/^\d{1,4}$/.test(count) || Number(count) <= 0 || Number(count) > 1000)) {
    renderActionError(batchCreateConversationResult, "创建数量只能填写 1 到 1000 之间的整数");
    batchConversationCountInput.focus();
    return;
  }

  if (!canRunBatchCreateConversation()) {
    const missingKeys = getBatchCreateConversationMissingKeys();

    renderActionError(batchCreateConversationResult, `缺少 ${missingKeys.join(", ")}，无法批量创建会话`);
    return;
  }

  const countText = count === "" ? "全部用户" : `${count} 个用户`;
  const confirmed = window.confirm(
    `确认批量创建会话？\n接收方uuid: ${toUuid}\n发送方范围: ${countText}\n执行顺序: 先开通一天会员，再发送默认文本 hi`
  );

  if (!confirmed) {
    return;
  }

  batchCreateConversationButton.disabled = true;
  setButtonProgress(batchCreateConversationButton, 0, 1);
  renderActionMessage(batchCreateConversationResult, "正在创建任务");

  try {
    const response = await fetch("/api/messages/batch-create-conversations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        toUuid,
        count,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderBatchCreateConversationResult(payload, toUuid);
    setBatchCreateConversationProgressButton(payload);

    if (payload.jobId) {
      await pollBatchCreateConversation(payload.jobId, toUuid);
    }
  } catch (error) {
    renderBatchCreateConversationResult(null, toUuid, error.message);
  } finally {
    batchCreateConversationButton.disabled = !canRunBatchCreateConversation();
    resetButtonProgress(batchCreateConversationButton, "批量创建会话");
  }
});

freeOneMinuteCallForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = freeOneMinuteUserIdInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(freeOneMinuteResult, "用户id只能包含数字");
    freeOneMinuteUserIdInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(freeOneMinuteResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法刷新免费一分钟`);
    return;
  }

  const confirmed = window.confirm(`确认刷新 userid ${userId} 的免费一分钟？`);

  if (!confirmed) {
    return;
  }

  freeOneMinuteButton.disabled = true;
  setButtonProgress(freeOneMinuteButton);
  renderActionMessage(freeOneMinuteResult, "正在执行");

  try {
    const response = await fetch("/api/free-one-minute-call/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderFreeOneMinuteResult("成功", payload.userId);
  } catch (error) {
    renderFreeOneMinuteResult("失败", userId, error.message);
  } finally {
    freeOneMinuteButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(freeOneMinuteButton, "刷新免费一分钟");
  }
});

streamerPpvAuditForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = streamerPpvUserIdInput.value.trim();
  const status = streamerPpvStatusSelect.value;
  const count = streamerPpvCountInput.value.trim();
  const statusName = {
    200: "审核通过",
    300: "审核拒绝"
  }[status] ?? "未知";

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(streamerPpvAuditResult, "用户id只能包含数字");
    streamerPpvUserIdInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(streamerPpvAuditResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法执行主播pp审核`);
    return;
  }

  if (!["200", "300"].includes(status)) {
    renderActionError(streamerPpvAuditResult, "审核状态只能选择审核通过或审核拒绝");
    streamerPpvStatusSelect.focus();
    return;
  }

  if (!/^\d{1,6}$/.test(count) || Number(count) <= 0) {
    renderActionError(streamerPpvAuditResult, "审核数量只能填写 1 到 999999 之间的整数");
    streamerPpvCountInput.focus();
    return;
  }

  const confirmed = window.confirm(`确认将主播 UID ${userId} 的 ${count} 张 pp 设置为${statusName}？`);

  if (!confirmed) {
    return;
  }

  streamerPpvAuditButton.disabled = true;
  setButtonProgress(streamerPpvAuditButton);
  renderActionMessage(streamerPpvAuditResult, "正在执行");

  try {
    const response = await fetch("/api/streamer-ppv/approve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        status,
        count,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderStreamerPpvAuditResult(
      payload.result.status,
      payload.userId,
      payload.result.successCount,
      payload.result.failureCount,
      payload.result.failureReason
    );
  } catch (error) {
    renderStreamerPpvAuditResult("失败", userId, 0, Number(count) || 1, error.message);
  } finally {
    streamerPpvAuditButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(streamerPpvAuditButton, "审核");
  }
});

streamerFacelivenessCountForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userIdentifier = streamerFacelivenessUserIdInput.value.trim();
  const count = streamerFacelivenessCountInput.value.trim();

  if (!/^\d{1,64}$/.test(userIdentifier)) {
    renderActionError(streamerFacelivenessCountResult, "主播标识只能填写用户id或uuid");
    streamerFacelivenessUserIdInput.focus();
    return;
  }

  if (!/^\d{1,12}$/.test(count) || Number(count) <= 0) {
    renderActionError(streamerFacelivenessCountResult, "人脸审核次数只能填写 1 到 999999999999 之间的整数");
    streamerFacelivenessCountInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(streamerFacelivenessCountResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新人脸审核次数`);
    return;
  }

  streamerFacelivenessCountButton.disabled = true;
  setButtonProgress(streamerFacelivenessCountButton);
  renderActionMessage(streamerFacelivenessCountResult, "正在执行");

  try {
    const response = await fetch("/api/streamer-faceliveness-count/set", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: userIdentifier,
        count
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      renderStreamerFacelivenessCountResult(
        "失败",
        payload.userId || userIdentifier,
        payload.result ?? {},
        payload.error || "执行失败"
      );
      return;
    }

    renderStreamerFacelivenessCountResult(
      payload.result.status,
      payload.userId,
      payload.result
    );
  } catch (error) {
    renderStreamerFacelivenessCountResult("失败", userIdentifier, {}, error.message);
  } finally {
    streamerFacelivenessCountButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(streamerFacelivenessCountButton, "更新次数");
  }
});

streamerAuditStatusForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userIdentifier = streamerAuditStatusUserIdInput.value.trim();
  const auditStatus = streamerAuditStatusSelect.value.trim();
  const auditStatusLabel = getStreamerAuditStatusLabel(auditStatus);

  if (!/^\d{1,64}$/.test(userIdentifier)) {
    renderActionError(streamerAuditStatusResult, "主播标识只能填写用户id或uuid");
    streamerAuditStatusUserIdInput.focus();
    return;
  }

  if (!/^[012]$/.test(auditStatus)) {
    renderActionError(streamerAuditStatusResult, "主播状态只能选择 0=待审核、1=已通过、2=未通过");
    streamerAuditStatusSelect.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(streamerAuditStatusResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新主播状态`);
    return;
  }

  if (!window.confirm(`确认将主播 ${userIdentifier} 的状态更新为 ${auditStatus}=${auditStatusLabel}？`)) {
    return;
  }

  streamerAuditStatusButton.disabled = true;
  setButtonProgress(streamerAuditStatusButton);
  renderActionMessage(streamerAuditStatusResult, "正在执行");

  try {
    const response = await fetch("/api/streamer-audit-status/set", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: userIdentifier,
        auditStatus,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      renderStreamerAuditStatusResult(
        "失败",
        payload.userId || userIdentifier,
        payload.result ?? { targetAuditStatus: Number(auditStatus) },
        payload.error || "执行失败"
      );
      return;
    }

    renderStreamerAuditStatusResult(
      payload.result.status,
      payload.userId,
      payload.result
    );
  } catch (error) {
    renderStreamerAuditStatusResult("失败", userIdentifier, { targetAuditStatus: Number(auditStatus) }, error.message);
  } finally {
    streamerAuditStatusButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(streamerAuditStatusButton, "更新状态");
  }
});

anchorPasswordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const userId = anchorPasswordUserIdInput.value.trim();

  if (!/^\d{1,32}$/.test(userId)) {
    renderActionError(anchorPasswordResult, "用户id只能包含数字");
    anchorPasswordUserIdInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(anchorPasswordResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法设置主播账户密码`);
    return;
  }

  const confirmed = window.confirm(`确认设置主播 UID ${userId} 的账户密码？`);

  if (!confirmed) {
    return;
  }

  anchorPasswordButton.disabled = true;
  setButtonProgress(anchorPasswordButton);
  renderActionMessage(anchorPasswordResult, "正在执行");

  try {
    const response = await fetch("/api/anchor-password/set", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderAnchorPasswordResult(payload.result.status, payload.userId, payload.number, payload.password);
  } catch (error) {
    renderAnchorPasswordResult("失败", userId, "未找到", "未返回", error.message);
  } finally {
    anchorPasswordButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(anchorPasswordButton, "设置密码");
  }
});

iosPackageForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const appName = iosPackageAppNameInput.value.trim();

  if (!/^[\p{L}\p{N} ._-]{1,128}$/u.test(appName)) {
    renderActionError(iosPackageResult, "app_name 只能包含字母、数字、空格、点、下划线或中划线，长度不能超过 128");
    iosPackageAppNameInput.focus();
    return;
  }

  iosPackageButton.disabled = true;
  setButtonProgress(iosPackageButton, 0, 1, "查询中");
  renderActionMessage(iosPackageResult, "正在查询");

  try {
    const response = await fetch(`/api/app-package/info?app_name=${encodeURIComponent(appName)}`);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "查询失败");
    }

    renderIosPackageSuccess(payload);
  } catch (error) {
    renderActionError(iosPackageResult, error.message);
  } finally {
    iosPackageButton.disabled = false;
    resetButtonProgress(iosPackageButton, "查询状态");
  }
});

auditStatusForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const appName = auditAppNameInput.value.trim();
  const auditedAt = auditedAtSelect.value;
  const modeName = auditedAt === "0" ? "审核模式" : "非审核模式";

  if (!/^[\p{L}\p{N} ._-]{1,128}$/u.test(appName)) {
    renderActionError(auditStatusResult, "appname 只能包含字母、数字、空格、点、下划线或中划线，长度不能超过 128");
    auditAppNameInput.focus();
    return;
  }

  if (!["0", "1"].includes(auditedAt)) {
    renderActionError(auditStatusResult, "防审核状态只能选择审核模式或非审核模式");
    auditedAtSelect.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(auditStatusResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法更新防审核状态`);
    return;
  }

  const confirmed = window.confirm(`确认将 appname ${appName} 设置为${modeName}？`);

  if (!confirmed) {
    return;
  }

  auditStatusButton.disabled = true;
  setButtonProgress(auditStatusButton);
  renderActionMessage(auditStatusResult, "正在执行");

  try {
    const response = await fetch("/api/audit-status/set", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        appName,
        auditedAt,
        confirm: true
      })
    });
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || "执行失败");
    }

    renderAuditStatusSuccess(payload);
  } catch (error) {
    renderActionError(auditStatusResult, error.message);
  } finally {
    auditStatusButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(auditStatusButton, "更新状态");
  }
});

testDataQueryForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const sql = testDataSqlInput.value.trim();

  if (sql === "") {
    renderActionError(testDataQueryResult, "请输入查询 SQL");
    testDataSqlInput.focus();
    return;
  }

  if (!runtimeConfig.configured) {
    renderActionError(testDataQueryResult, `缺少 ${runtimeConfig.missingKeys.join(", ")}，无法查询测试数据`);
    return;
  }

  testDataQueryButton.disabled = true;
  setButtonProgress(testDataQueryButton);
  renderActionMessage(testDataQueryResult, "正在查询");

  try {
    const response = await fetch("/api/test-data/query", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ sql })
    });
    const payload = await response.json();

    if (!response.ok) {
      renderActionError(testDataQueryResult, payload.error || "查询失败");
      return;
    }

    renderTestDataQuerySuccess(payload);
  } catch (error) {
    renderActionError(testDataQueryResult, error.message);
  } finally {
    testDataQueryButton.disabled = !runtimeConfig.configured;
    resetButtonProgress(testDataQueryButton, "查询数据");
  }
});

for (const item of directoryItems) {
  item.addEventListener("click", (event) => {
    const tabId = item.dataset.tab;

    if (tabId === "userTools") {
      activateUserTool();
      activateSubtab("addWalletCoins");
      return;
    }

    if (tabId === "streamerTools") {
      activateStreamerTool();
      return;
    }

    if (tabId === "toolTools") {
      activateToolTool();
      return;
    }

    activateTab(tabId);
  });
}

window.addEventListener("hashchange", () => {
  activateRoute(window.location.hash);
});

for (const button of subtabButtons) {
  button.addEventListener("click", () => {
    activateSubtab(button.dataset.subtab);
  });
}

for (const button of userToolButtons) {
  button.addEventListener("click", () => {
    activateUserTool(button.dataset.userTab);
  });
}

for (const button of streamerToolButtons) {
  button.addEventListener("click", () => {
    activateStreamerTool(button.dataset.streamerTab);
  });
}

for (const button of toolToolButtons) {
  button.addEventListener("click", () => {
    activateToolTool(button.dataset.toolTab);
  });
}

activateRoute(window.location.hash);

loadRuntimeConfig().catch((error) => {
  setStatus("服务异常", "blocked");
  renderError(error.message);
});
