import { sharepointRequest } from './MsalConfig';
import { FeedbackEntry, Sentiment } from '../types';
import { IPublicClientApplication, AccountInfo } from '@azure/msal-browser';

const SHAREPOINT_SITE_URL = "https://ekedp.sharepoint.com/sites/CustomerServiceDesk";
const LIST_NAME = "Customers Response";

interface SharePointItem {
  ID: number;
  Feedback?: string;
  Created?: string;
  District?: string;
  Stars?: string | number;
  Customer_x0020_Comment?: string;
  Comment?: string;
  Comments?: string;
  Title?: string;
  Ticket_x0020_ID?: string;
  TicketID?: string;
}

export const fetchSharePointData = async (
  instance: IPublicClientApplication,
  account: AccountInfo
): Promise<FeedbackEntry[]> => {
  try {
    const response = await instance.acquireTokenSilent({
      ...sharepointRequest,
      account: account,
    });

    const accessToken = response.accessToken;

    if (accessToken) {
      console.log("Successfully obtained SharePoint Access Token:", accessToken.substring(0, 10) + "...");
    } else {
      console.warn("No access token returned from acquireTokenSilent.");
    }
    const endpoint = `${SHAREPOINT_SITE_URL}/_api/web/lists/getbytitle('${encodeURIComponent(LIST_NAME)}')/items?$top=5000&$orderby=Created desc`;

    const apiResponse = await fetch(endpoint, {
      headers: {
        'Accept': 'application/json;odata=nometadata',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      throw new Error(`SharePoint API error: ${apiResponse.status} ${errorText}`);
    }

    const data = await apiResponse.json();
    const items: SharePointItem[] = data.value || [];

    return items.map((item): FeedbackEntry => {
      const fb = item.Feedback || "";
      const fl = fb.toLowerCase();
      
      const s: Sentiment = (fl.includes('extremely') || fl === 'satisfied') 
        ? 'positive' 
        : (fl.includes('very unsatisfied') ? 'negative' : 'neutral');

      const dr = item.Created || "";
      let ts = 0;
      let date = dr;
      let time = "";

      try {
        const dt = new Date(dr);
        if (!isNaN(dt.getTime())) {
          ts = parseInt(dt.toISOString().slice(0, 10).replace(/-/g, '')) * 10000 + dt.getHours() * 100 + dt.getMinutes();
          date = dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
          time = dt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
        }
      } catch {
        // Fallback to original string
      }

      const district = item.District || "";
      const formattedDistrict = district.length > 0 
        ? district.charAt(0).toUpperCase() + district.slice(1).toLowerCase() 
        : '';

      return {
        id: item.TicketID || item.Title || item.Ticket_x0020_ID || "N/A", 
        spId: item.ID,
        fb: fb,
        stars: item.Stars ? parseInt(item.Stars.toString()) : 0,
        comment: (item.Customer_x0020_Comment || item.Comments || item.Comment || "").slice(0, 300),
        date: date,
        time: time,
        ts: ts,
        s: s,
        district: formattedDistrict,
      };
    });
  } catch (error) {
    if (error && typeof error === "object" && "errorCode" in error) {
      if (error.errorCode === "interaction_required") {
        console.error("SharePoint Interaction Required: Please sign out and sign back in to grant permissions.");
      }
    }
    console.error("Error fetching SharePoint data:", error);
    throw error;
  }
};

export const fetchSharePointItem = async (
  instance: IPublicClientApplication,
  account: AccountInfo,
  listName: string,
  itemId: string
): Promise<any> => {
  try {
    const response = await instance.acquireTokenSilent({
      ...sharepointRequest,
      account: account,
    });

    const accessToken = response.accessToken;
    const endpoint = `${SHAREPOINT_SITE_URL}/_api/web/lists/getbytitle('${encodeURIComponent(listName)}')/items(${itemId})`;

    const apiResponse = await fetch(endpoint, {
      headers: {
        'Accept': 'application/json;odata=nometadata',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      throw new Error(`SharePoint API error: ${apiResponse.status} ${errorText}`);
    }

    return await apiResponse.json();
  } catch (error) {
    console.error(`Error fetching SharePoint item ${itemId} from ${listName}:`, error);
    throw error;
  }
};

export const updateSharePointQAComment = async (
  instance: IPublicClientApplication,
  account: AccountInfo,
  itemId: number,
  comment: string
): Promise<void> => {
  try {
    const response = await instance.acquireTokenSilent({
      ...sharepointRequest,
      account: account,
    });

    const accessToken = response.accessToken;
    const endpoint = `${SHAREPOINT_SITE_URL}/_api/web/lists/getbytitle('${encodeURIComponent(LIST_NAME)}')/items(${itemId})`;

    console.log(`Updating SharePoint item ${itemId} in ${LIST_NAME} with comment:`, comment);

    const apiResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Accept': 'application/json;odata=nometadata',
        'Content-Type': 'application/json;odata=nometadata',
        'Authorization': `Bearer ${accessToken}`,
        'IF-MATCH': '*',
        'X-HTTP-Method': 'MERGE',
      },
      body: JSON.stringify({
        'QAComment': comment
      }),
    });

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      throw new Error(`SharePoint API update error: ${apiResponse.status} ${errorText}`);
    }
  } catch (error) {
    console.error(`Error updating SharePoint item ${itemId}:`, error);
    throw error;
  }
};

export interface UserRoleInfo {
  Email: string;
  Role: string;
}

export const fetchUserRole = async (
  instance: IPublicClientApplication,
  account: AccountInfo
): Promise<UserRoleInfo | null> => {
  try {
    const response = await instance.acquireTokenSilent({
      ...sharepointRequest,
      account: account,
    });

    const accessToken = response.accessToken;
    const email = account.username;

    // Use $filter to find the user by email.
    const endpoint = `${SHAREPOINT_SITE_URL}/_api/web/lists/getbytitle('${encodeURIComponent("Customer Response Userdb")}')/items?$filter=Email eq '${email}'`;

    const apiResponse = await fetch(endpoint, {
      headers: {
        'Accept': 'application/json;odata=nometadata',
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      // If list doesn't exist or other error, log it but return null to fail closed
      console.error(`SharePoint API error in fetchUserRole: ${apiResponse.status} ${errorText}`);
      return null;
    }

    const data = await apiResponse.json();
    const items = data.value || [];

    if (items.length > 0) {
      return {
        Email: items[0].Email,
        Role: items[0].Role
      };
    }

    return null;
  } catch (error) {
    console.error("Error fetching user role from SharePoint:", error);
    return null;
  }
};

